import { Injectable, NotFoundException } from '@nestjs/common';
import UserToken from '@/app/models/user/user-token.model';

@Injectable()
export class SessionsService {
  // List all active sessions
  async findAll(): Promise<UserToken[]> {
    return UserToken.findAll({ where: { revoked: false } });
  }

  // Revoke a session by JTI
  async revoke(jti: string): Promise<{message: string}> {
    const session = await UserToken.findOne({ where: { jti, revoked: false } });
    if (!session) throw new NotFoundException('Session not found');
    await session.update({ revoked: true });
    return {message: 'Session is logout successfully.'}
  }
}