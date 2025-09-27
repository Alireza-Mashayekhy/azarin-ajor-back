import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  listAllUsers() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        phone: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
      },
      orderBy: { id: 'desc' },
    });
  }

  async loginOrRegister(phone: string, code?: string) {
    // naive OTP: fixed '11111' for now
    const OTP = '11111';
    console.log(code);
    if (!code) {
      // issue otp step (mock)
      throw new ForbiddenException('کد تایید نادرست است');
    }
    if (code !== OTP) {
      throw new ForbiddenException('کد تایید نادرست است');
    }
    const user = await this.prisma.user.upsert({
      where: { phone },
      update: {},
      create: { phone },
    });
    const token = await this.jwt.signAsync({ sub: user.id, role: user.role });
    return {
      ok: true,
      token,
      tokenType: 'Bearer',
      user: { id: user.id, phone: user.phone, role: user.role },
    };
  }
}
