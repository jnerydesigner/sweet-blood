import { ObjectId } from "@domain/value-objects/object-id.value-object";

export type UserProps = {
    email: string;
    password: string;
};

export class UserEntity {
    private readonly _id: ObjectId;
    private readonly _email: string;
    private readonly _password: string;

    constructor(props: UserProps, id?: ObjectId) {
        this._id = id || ObjectId.create();
        this._email = props.email;
        this._password = props.password;
    }

    static create(props: UserProps): UserEntity {
        return new UserEntity(props);
    }
    /* ===== Getters ===== */

    get id(): string {
        return this._id.value;
    }

    get email(): string {
        return this._email;
    }

    get password(): string {
        return this._password;
    }

    /* ===== Serialização controlada ===== */

    toJSON() {
        return {
            id: this.id,
            email: this.email,
            password: this.password,
        };
    }
}
