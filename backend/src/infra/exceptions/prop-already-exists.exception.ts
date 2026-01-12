import { HttpException, HttpStatus } from "@nestjs/common";

export class PropAlreadyExistsException extends HttpException {
    constructor(propName: string, customMessage?: string) {
        super({
            message: customMessage || `Prop ${propName} already exists`,
            error: 'CONFLICT',
        }, HttpStatus.CONFLICT);
    }
}