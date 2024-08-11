import { Module } from '@nestjs/common';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';
import { v4 as uuidv4 } from 'uuid';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    PinoLoggerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => {
        return {
          pinoHttp: {
            genReqId: (request) => {
              const correlationId =
                request.headers['x-correlation-id'] || uuidv4();
              const authId = request.headers['authUserId'];
              return `${correlationId} - ${authId || 'unknown'}`;
            },
            serializers: {
              req: (req) => ({
                method: req.method,
                url: req.url,
                path: req.path,
                parameters: req.params,
                query: req.query,
                headers: req.headers,
                body: req.raw.body,
              }),
              res: (res) => ({
                statusCode: res.statusCode,
              }),
            },

            redact: ['req.headers.authorization', 'req.body.password'],

            customLogLevel: (res, err) => {
              if (res.statusCode >= 400 && res.statusCode < 500) {
                return 'warn';
              } else if (res.statusCode >= 500 || err) {
                return 'error';
              }
              return 'info';
            },
          },
        };
      },
    }),
  ],
})
export class CustomLoggerModule {}
