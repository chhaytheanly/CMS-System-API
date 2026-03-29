import { Controller, Post, Body, Get, Req, BadRequestException, Res, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { AuthService } from './service';
import { LoginDto, LogoutDto } from './dto';
import { Device } from '@/app/common/decorators/device.decorator';
import { DeviceInfo } from '@/app/shared/interface/device-info.interface';
import { Request, Response } from 'express';
import { UserDecorator } from '@/app/common/decorators/user.decorator';
import User from '@/app/models/user/user.model';
import Role from '@/app/models/user/role.model';
import Permission from '@/app/models/user/permission.model';

@Controller()
export class AuthController {
  constructor(private _service: AuthService) { }

  @Get('profile')
  async getProfile(@UserDecorator() userDec: { id: number }) {
    const user = await User.findOne({
      where: { id: userDec.id },
      attributes: ['id', 'name', 'email', 'status', 'avatar', 'createdAt', 'updatedAt'], // exclude password
      include: [
        {
          model: Role,
          attributes: ['id', 'name'],
          include: [
            {
              model: Permission,
              attributes: ['id', 'name', 'description'],
              through: { attributes: [] }
            },
          ],
        },
      ],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
  @Post('login')
  async login(
    @Body() dto: LoginDto, 
    @Device() deviceInfo: DeviceInfo, 
    @Res({ passthrough: true }) res: Response
  ): Promise<{ accessToken: string }> {
    try {
      const user = await this._service.validateUser(dto.login, dto.password);
      const tokens = await this._service.issueTokens(user, deviceInfo);
      // Set refresh token in HttpOnly cookie
      res.cookie('refreshToken', tokens.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
      });
      return { accessToken: tokens.accessToken };
    } catch (error) {
      console.log(error)
      throw new BadRequestException(error.message)
    }
  }

  @Post('refresh')
  async refresh(@Req() req: Request, @Device() deviceInfo: DeviceInfo, @Res({ passthrough: true }) res: Response): Promise<{ accessToken: string }> {
    const refreshToken = req.cookies['refreshToken'];
    if (!refreshToken) throw new UnauthorizedException('No refresh token');

    const tokens = await this._service.rotateRefresh(refreshToken, deviceInfo);
    // Set new refresh token cookie
    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return { accessToken: tokens.accessToken };
  }

  @Post('logout')
  async logout(
    @UserDecorator() user: User,
    @Res({ passthrough: true }) res: Response,
  ) {
    if (!user) throw new Error('Unauthorized');

    // Get refresh token from HttpOnly cookie
    const refreshToken = res.req.cookies?.['refreshToken'];
    if (!refreshToken) {
      return { message: 'No active session' };
    }

    // Decode refresh token to get jti
    let payload: any;
    try {
      payload = await this._service.decodeRefreshToken(refreshToken);
    } catch (err) {
      res.clearCookie('refreshToken', { path: '/' });
      return { message: 'Invalid token, logged out' };
    }

    // Revoke only this session
    await this._service.logoutByJti(user.id, payload.jti);

    // Clear refresh token cookie
    res.clearCookie('refreshToken', { path: '/' });

    return { message: 'Logged out from this device' };
  }
}