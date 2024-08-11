import { Request } from 'express';
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
/**
 * A decorator to get the request sender from the API Key
 */
export default createParamDecorator((data: unknown, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest() as Request;
  const apiKey = req.headers['x-api-key'] as string;
  const info = apiKey.split('.')[1];
  const { owner } = JSON.parse(Buffer.from(info, 'base64').toString('utf8'));
  return owner;
});
