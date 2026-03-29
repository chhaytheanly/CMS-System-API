import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class ExceptionErrorsFilter implements ExceptionFilter {
  private readonly logger = new Logger(ExceptionErrorsFilter.name);

  async catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let errorInfo: string | string[] = 'Unexpected error occurred';
    let errorType = 'Internal Server Error';
    let errors: { type: string; message: string }[] | undefined;

    // 🔹 Handle Sequelize Unique Constraint Error
    if ((exception as any).name === 'SequelizeUniqueConstraintError') {
      const err: any = exception;
      status = HttpStatus.CONFLICT;
      const fields = err.errors?.map((e) => e.path).join(', ') || 'field';
      const values = err.errors?.map((e) => e.value).join(', ');
      errorInfo = `Duplicate entry: ${fields} = ${values}`;
      errorType = 'Conflict';
      errors = err.errors?.map((e) => ({
        type: e.path,
        message: `${e.path} "${e.value}" already exists`,
      }));
    }
    // 🔹 Handle Sequelize Foreign Key Error
    else if ((exception as any).name === 'SequelizeForeignKeyConstraintError') {
      const err: any = exception;
      status = HttpStatus.BAD_REQUEST;
      errorInfo = `Invalid reference in field "${err.index}"`;
      errorType = 'Foreign Key Constraint';
      errors = [
        {
          type: err.index,
          message: `Referenced value does not exist`,
        },
      ];
    }
    // 🔹 Handle Sequelize Validation Error
    else if ((exception as any).name === 'SequelizeValidationError') {
      const err: any = exception;
      status = HttpStatus.BAD_REQUEST;
      errorInfo = 'Validation failed';
      errorType = 'Database Validation Error';
      errors = err.errors?.map((e) => ({
        type: e.path,
        message: e.message,
      }));
    }
    // 🔹 Handle NestJS HttpException (class-validator etc.)
    else if (exception instanceof HttpException) {
      const res: any = exception.getResponse();
      status = exception.getStatus();
      errorInfo = typeof res === 'string' ? res : res.message || 'Unexpected error';
      errorType = typeof res === 'object' ? res.error || exception.name : exception.name;

      if (Array.isArray(errorInfo)) {
        errors = errorInfo.map((msg) => ({
          type: 'field',
          message: msg,
        }));
        errorInfo = 'Invalid Entity';
      }
    }

    const responseBody = {
      status_code: status,
      message: Array.isArray(errorInfo) ? errorInfo.join('; ') : errorInfo,
      error: errorType,
      ...(errors ? { errors } : {}),
      timestamp: formatDate(new Date()),
      path: request.url,
    };

    // Log the error
    this.logger.error(
      `${request.method} ${request.url}`,
      JSON.stringify(responseBody),
      (exception instanceof Error ? exception.stack : undefined) as string,
    );

    response.status(status).json(responseBody);
  }
}

// Format timestamp
function formatDate(date: Date): string {
  const pad = (num: number) => num.toString().padStart(2, '0');
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());
  const amPm = date.getHours() >= 12 ? 'PM' : 'AM';
  return `${day}-${month}-${year} ${hours}:${minutes}:${seconds} ${amPm}`;
}