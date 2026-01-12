import { Module } from '@nestjs/common';
import { DatabaseModule } from './database.module';
import { UserController } from '@presenters/users/user.controller';
import { UserService } from '@application/services/user.service';

@Module({
  imports: [DatabaseModule],
  controllers: [UserController],
  providers: [UserService],
  exports: [],
})
export class UserModule {}
