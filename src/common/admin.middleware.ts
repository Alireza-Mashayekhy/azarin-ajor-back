import { Injectable, NestMiddleware, ForbiddenException } from '@nestjs/common';

@Injectable()
export class AdminMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    let user = req.user as { role?: 'ADMIN' | 'USER' } | undefined;
    // Allow simple header-based role injection for now (e.g., x-role: ADMIN)
    if (!user && req.headers) {
      const roleHeader = (req.headers['x-role'] || req.headers['X-Role']) as
        | string
        | undefined;
      if (roleHeader === 'ADMIN' || roleHeader === 'USER') {
        user = { role: roleHeader as 'ADMIN' | 'USER' };
        req.user = user;
      }
    }
    if (!user || user.role !== 'ADMIN') {
      throw new ForbiddenException('Admin access required');
    }
    next();
  }
}
