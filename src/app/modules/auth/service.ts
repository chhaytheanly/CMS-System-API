import UserToken from '@/app/models/user/user-token.model';
import User from '@/app/models/user/user.model';
import { DeviceInfo } from '@/app/shared/interface/device-info.interface';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { v4 as uuidv4 } from 'uuid';
import { ConfigService } from '@nestjs/config';
import { Tokens } from './interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) { }

  async validateUser(email: string, password: string): Promise<User> {
    const user = await User.findOne({ where: { email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const isValid = await user.validatePassword(password);
    if (!isValid) throw new UnauthorizedException('Invalid credentials');
    return user;
  }

  async issueTokens(user: User, deviceInfo?: DeviceInfo): Promise<Tokens> {
    const jti = uuidv4();

    const accessToken = this.jwtService.sign(
      { sub: user.id, email: user.email, role_id: user.role_id },
      {
        secret: this.configService.get<string>('jwt.access.secret'),
        expiresIn: this.configService.get<string>('jwt.access.expiresIn'),
      },
    );

    const refreshToken = this.jwtService.sign(
      { sub: user.id, type: 'refresh', jti },
      {
        secret: this.configService.get<string>('jwt.refresh.secret'),
        expiresIn: this.configService.get<string>('jwt.refresh.expiresIn'),
      },
    );

    const { exp } = this.jwtService.verify(refreshToken, {
      secret: this.configService.get<string>('jwt.refresh.secret'),
    }) as { exp: number };

    await UserToken.create({
      user_id: user.id,
      jti,
      token_hash: refreshToken,
      ip: deviceInfo?.ip,
      browser: deviceInfo?.browser,
      os: deviceInfo?.os,
      platform: deviceInfo?.platform,
      device: deviceInfo?.device,
      expires_at: new Date(exp * 1000),
      revoked: false,
    });

    return { accessToken, refreshToken };
  }

  async rotateRefresh(refreshToken: string, deviceInfo?: DeviceInfo): Promise<Tokens> {
    let payload: any;
    try {
      payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('jwt.refresh.secret'),
      });
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    if (payload?.type !== 'refresh' || !payload?.sub || !payload?.jti) {
      throw new UnauthorizedException('Malformed refresh token');
    }

    const tokenRow = await UserToken.findOne({
      where: { user_id: payload.sub, jti: payload.jti, revoked: false },
    });
    if (!tokenRow) throw new UnauthorizedException('Refresh token not found');

    const matches = await tokenRow.compare(refreshToken);
    if (!matches) throw new UnauthorizedException('Refresh token mismatch');

    if (tokenRow.expires_at && tokenRow.expires_at.getTime() < Date.now()) {
      throw new UnauthorizedException('Refresh token expired');
    }

    await tokenRow.update({ revoked: true });

    const user = await User.findByPk(payload.sub);
    if (!user) throw new UnauthorizedException('User not found');

    return this.issueTokens(user, deviceInfo);
  }

  async logoutByJti(userId: number, jti: string) {
    await UserToken.update({ revoked: true }, { where: { user_id: userId, jti } });
  }

  async logoutAll(userId: number) {
    await UserToken.update({ revoked: true }, { where: { user_id: userId, revoked: false } });
  }

  async decodeRefreshToken(refreshToken: string) {
    return this.jwtService.verify(refreshToken, {
      secret: this.configService.get<string>('jwt.refresh.secret'),
    });
  }
}
