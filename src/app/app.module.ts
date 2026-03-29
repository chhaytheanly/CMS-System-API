// =================================================================>> Core Libraries
import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR, RouterModule } from '@nestjs/core';

// =================================================================>> Third Party Libraries

// =================================================================>> Custom Libraries
import { ConfigModule } from '@/config/config.module';

import { ExceptionErrorsFilter } from './common/exceptions/errors.filter';
import { TimeoutInterceptor } from './common/interceptors/timeout.interceptor';
import { DeviceTrackerMiddleware } from './common/middlewares/device-tracker.middleware';

import { appRoutes } from './app.routes';
import { AppController } from './app.controller';
import { AuthModule } from './modules/auth/module';
import { JwtAuthMiddleware } from './common/middlewares/auth.middleware';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersModule } from './modules/user/module';
import { RolesModule } from './modules/role/module';
import { SessionsModule } from './modules/session/module';
import { PermissionsModule } from './modules/permission/module';
import { AuditMiddleware } from './common/middlewares/audit.middleware';
import { CMSModule } from './modules/cms/module';
import { DashboardModule } from './modules/dashboard/module';

@Module({
  imports: [
    ConfigModule,
    AuthModule,
    UsersModule,
    RolesModule,
    PermissionsModule,
    SessionsModule,
    CMSModule,
    DashboardModule,
    RouterModule.register(appRoutes)
  ],
  controllers: [AppController],
  providers: [
    JwtService,
    ConfigService,
    {
      provide: APP_FILTER,
      useClass: ExceptionErrorsFilter,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TimeoutInterceptor
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // Apply DeviceTrackerMiddleware globally
    consumer
      .apply(DeviceTrackerMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });

    consumer
      .apply(JwtAuthMiddleware)
      .exclude({ path: '/', method: RequestMethod.ALL })
      .forRoutes({ path: '*', method: RequestMethod.ALL });

    consumer
      .apply(AuditMiddleware)
      .exclude({ path: '/', method: RequestMethod.ALL })
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
