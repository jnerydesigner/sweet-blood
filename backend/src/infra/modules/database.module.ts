import { USER_REPOSITORY } from '@domain/tokens/user-repository.token';
import { UserMongorepository } from '@infra/database/repositories/user-mongo.repository';
import { User, UserSchema } from '@infra/database/schemas/user.schema';
import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Global()
@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: User.name,
        schema: UserSchema,
      },
    ]),
  ],
  controllers: [],
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: UserMongorepository,
    },
  ],
  exports: [USER_REPOSITORY],
})
export class DatabaseModule { }
