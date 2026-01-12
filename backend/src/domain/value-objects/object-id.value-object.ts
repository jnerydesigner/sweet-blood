import { ObjectId as ObjectIdMongo } from 'mongodb';

export class ObjectId {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
  }

  static create() {
    const id = ObjectIdMongo.generate();
    return new ObjectId(id.toString());
  }

  /**
   * Cria a partir de um valor existente (Mongo _id)
   */
  static from(value: string): ObjectId {
    if (!ObjectId.isValid(value)) {
      throw new Error('Invalid Mongo ObjectId');
    }

    return new ObjectId(value);
  }

  /**
   * Usado apenas em testes ou domínios que não dependem do Mongo
   */
  static fake(): ObjectId {
    return new ObjectId('000000000000000000000000');
  }

  static isValid(value: string): boolean {
    // Mongo ObjectId = 24 chars hex
    return /^[a-f\d]{24}$/i.test(value);
  }

  get value(): string {
    return this._value;
  }

  equals(other?: ObjectId): boolean {
    if (!other) return false;
    return this._value === other._value;
  }
}
