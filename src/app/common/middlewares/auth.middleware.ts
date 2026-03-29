import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

const PUBLIC_ROUTES = [
  '/api/v1/auth/login',
  '/api/v1/auth/refresh'
];

@Injectable()
export class JwtAuthMiddleware implements NestMiddleware {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  use(req: Request, res: Response, next: NextFunction) {
    // Skip public routes (exact match or startsWith for nested paths)
    if (PUBLIC_ROUTES.some(route => req.path.startsWith(route))) {
      return next();
    }

    const authHeader = req.headers['authorization'];
    if (!authHeader) {
      throw new UnauthorizedException('No authorization header provided');
    }

    const [scheme, token] = authHeader.split(' ');
    if (scheme !== 'Bearer' || !token) {
      throw new UnauthorizedException('Invalid token format');
    }

    try {
      const secret = this.configService.get<string>('jwt.access.secret');
      if (!secret) {
        throw new UnauthorizedException('JWT secret is not configured');
      }
      const payload = this.jwtService.verify(token, { secret });
      req['user'] = { ...payload, id: payload.sub}; // attach payload to request
      next();
    } catch (err) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}