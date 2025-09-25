import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { Roles } from '../common/roles.decorator';
import { RolesGuard } from '../common/roles.guard';
import { JwtAuthGuard } from '../common/jwt-auth.guard';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  // Admin: list all users
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Get('admin/users')
  listUsers() {
    return this.userService.listAllUsers();
  }

  // Login/Register via OTP (single endpoint)
  @Post('auth/otp')
  loginOrRegister(@Body() dto: { phone: string; code?: string }) {
    console.log(dto);
    return this.userService.loginOrRegister(dto.phone, dto.code);
  }
}
