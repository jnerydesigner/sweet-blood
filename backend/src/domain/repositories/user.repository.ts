import { UserEntity } from '@domain/entities/user.entity';

export interface UserRepository {
  create(userEntity: UserEntity): Promise<any>;
  findByEmail(email: string): Promise<any>;
  findById(id: string): Promise<any>;
  update(id: string, data: any): Promise<any>;
  delete(id: string): Promise<any>;
}
