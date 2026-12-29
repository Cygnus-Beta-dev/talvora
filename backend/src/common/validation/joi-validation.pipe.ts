import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import Joi from "joi";

@Injectable()
export class JoiValidationPipe implements PipeTransform {
  constructor(private readonly schema: Joi.ObjectSchema | Joi.ArraySchema) {}

  transform(value: unknown) {
    const result = this.schema.validate(value, {
      abortEarly: false,
      allowUnknown: false,
      stripUnknown: false,
    });
    if (result.error) {
      throw new BadRequestException({
        message: "Validation failed",
        details: result.error.details.map((d) => d.message),
      });
    }
    return result.value;
  }
}
