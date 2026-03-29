import AuditLog from '@/app/models/user/audit-log.model';
import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';


@Injectable()
export class AuditMiddleware implements NestMiddleware {
  private readonly logger = new Logger('Audit');

  async use(req: Request, res: Response, next: NextFunction) {
    const start = Date.now();
    res.on('finish', async () => {
      const duration = Date.now() - start;
      if (['POST', 'PATCH', 'DELETE', 'UPDATE'].includes(req.method)) {
        const user = req['user'] || null;
        await AuditLog.create({
          user_id: (user as any)?.sub,
          action: `${req.method} ${req.path}`,
          resource: req.path.split('/')[1],
          device_info: req['deviceInfo'],
        });
        this.logger.log(`Audit logged: ${req.method} ${req.path} by user ${(user as any)?.sub}`);
      }
    });
    next();
  }
}