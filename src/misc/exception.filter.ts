import {
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

/**
 * A NestJS Filter for filtering exceptions
 */
@Catch()
export default class CustomExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    console.error(
      `[${CustomExceptionFilter.name}]` + 'Caught exception: \n',
      exception,
    );
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    let status: number;
    let message: string;
    if (exception instanceof HttpException) {
      status = exception.getStatus()
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
      const response: any = exception.getResponse();
      message = response.message || exception.message || 'Something went wrong';
    } else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Something went wrong';
    }
    response.status(status).json({
      statusCode: status,
      success: false,
      message,
    });
  }
}
