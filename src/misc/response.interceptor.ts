import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { map } from 'rxjs/operators';

@Injectable()
export default class ResponseFormatInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    const request = context.switchToHttp().getRequest();
    const { url } = request;

    return next.handle().pipe(
      map((data) => {
        if (data instanceof Error) {
          throw new Error('Something went wrong');
        }
        let message: string;
        const pagination = data.pagination || undefined;
        if (typeof data === 'string') {
          message = data;
          data = {};
        }
        return {
          statusCode: context.switchToHttp().getResponse().statusCode,
          success: true,
          data: data.data || data,
          message: message || undefined,
          pagination,
        };
      }),
    );
  }
}

