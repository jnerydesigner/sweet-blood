import { Types } from 'mongoose';
import { User } from '../schemas/user.schema';
import { UserEntity, UserProps } from '@domain/entities/user.entity';
import { ObjectId } from '@domain/value-objects/object-id.value-object';

export class UserMapper {
    static toPersistence(entity: UserEntity) {
        return {
            email: entity.email,
            password: entity.password,
        };
    }

    static toDomain(persistence: User) {
        const id = ObjectId.from(persistence._id.toString());

        const userProps: UserProps = {
            email: persistence.email,
            password: persistence.password,
        }

        console.log(persistence)
        return new UserEntity(userProps, id);
    }
}

export type UserMongo = {
    _id: Types.ObjectId;
    email: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}
