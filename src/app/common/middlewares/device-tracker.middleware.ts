import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import * as requestIp from 'request-ip';
import * as useragent from 'express-useragent';
import { DeviceInfo } from '@/app/shared/interface/device-info.interface';

@Injectable()
export class DeviceTrackerMiddleware implements NestMiddleware {
  private readonly logger = new Logger(DeviceTrackerMiddleware.name);

  async use(req: Request, res: Response, next: NextFunction) {
    let ip =
      req.headers['x-forwarded-for']?.toString().split(',')[0] ||
      req.socket?.remoteAddress ||
      requestIp.getClientIp(req) ||
      '127.0.0.1';

    if (ip.startsWith('::ffff:')) ip = ip.replace('::ffff:', '');
    if (ip === '::1') ip = '127.0.0.1';

    const agent = useragent.parse(req.headers['user-agent'] || '');
    const platform = req.headers['x-flutter'] === 'true' ? 'Mobile' : agent.device?.type || 'Web';

    const deviceInfo: DeviceInfo = {
      ip,
      browser: agent.browser || 'Unknown',
      os: agent.os || 'Unknown',
      platform,
      device: agent.source || 'Unknown', // fix: assign the device string
      timestamp: new Date(),
    };

    (req as any).deviceInfo = deviceInfo;
    this.logger.log(`Device Info: ${JSON.stringify(deviceInfo)}`);

    next();
  }
}