import { UserService } from '@application/services/user.service';
import { type UserProps } from '@domain/entities/user.entity';
import { Body, Controller, Get, Post } from '@nestjs/common';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post('register')
  create(@Body() createUserDto: UserProps) {
    const { email, password } = createUserDto;
    return this.userService.create({ email, password });
  }


}
