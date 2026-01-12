import { UserRepository } from '@domain/repositories/user.repository';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '../schemas/user.schema';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { UserEntity } from '@domain/entities/user.entity';
import { UserMapper } from '../mappers/user.mapper';

@Injectable()
export class UserMongorepository implements UserRepository {
    constructor(
        @InjectModel(User.name) private readonly userModel: Model<User>,
    ) { }
    async create(userEntity: UserEntity): Promise<any> {

        const userMapper = UserMapper.toPersistence(userEntity);
        const response = await this.userModel.create(userMapper);

        console.log(response)

        return UserMapper.toDomain(response);
    }
    async findByEmail(email: string): Promise<any> {
        const finduser = await this.userModel.findOne({ email });

        console.log(finduser)

        return finduser;
    }
    findById(id: string): Promise<any> {
        return this.userModel.findById(id);
    }
    update(id: string, data: any): Promise<any> {
        return this.userModel.updateOne({ _id: id }, data);
    }
    delete(id: string): Promise<any> {
        return this.userModel.deleteOne({ _id: id });
    }
}
