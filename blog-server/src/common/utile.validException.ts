import { BadRequestException, HttpStatus } from "@nestjs/common";
import { ValidationError } from "class-validator";

/**
 * 用户调用接口传入数据时，返回指定第一个错误。
 * @param errors 
 * @returns 
 */
export function translateValidationErrors(errors: ValidationError[]): BadRequestException {

  const message: string[] = [];

  if (Array.isArray(errors)) {
    errors.forEach(error => {
      for (const [key, val] of Object.entries(error.constraints ?? {})) {
        if (key === 'whitelistValidation') {
          const propertyNmae: string = error?.property
          message.push(`参数${propertyNmae}校验失败`);
        } else {
          message.push(val);
        }
      }
    })
  }

  return new BadRequestException({
    statusCode: HttpStatus.BAD_REQUEST,
    message,
    errors: "Bad Request"
  })
}