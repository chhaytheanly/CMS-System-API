import { DeviceInfo } from '@/app/shared/interface/device-info.interface';
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Device = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): DeviceInfo => {
    const request = ctx.switchToHttp().getRequest();
    return request.deviceInfo;
  },
);