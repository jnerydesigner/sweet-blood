import { Inject, Injectable } from '@nestjs/common';
import { type UserRepository } from '@domain/repositories/user.repository';
import { USER_REPOSITORY } from '@domain/tokens/user-repository.token';
import { UserEntity, UserProps } from '@domain/entities/user.entity';
import { PropAlreadyExistsException } from '@infra/exceptions/prop-already-exists.exception';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: UserRepository,
  ) { }
  async create(props: UserProps) {
    const user = await this.userRepository.findByEmail(props.email);

    if (user) {
      throw new PropAlreadyExistsException('email', 'User already exists');
    }
    const passHashed = await bcrypt.hash(props.password, 10)
    const userEntity = UserEntity.create({ ...props, password: passHashed });
    return this.userRepository.create(userEntity);
  }
}
