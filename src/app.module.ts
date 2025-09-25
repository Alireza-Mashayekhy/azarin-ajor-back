import { Module, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './user/user.module';
import { AdminMiddleware } from './common/admin.middleware';

@Module({
  imports: [PrismaModule, UserModule],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    // Example: protect all admin routes
    consumer
      .apply(AdminMiddleware)
      .forRoutes({ path: 'admin/(.*)', method: RequestMethod.ALL });
  }
}
