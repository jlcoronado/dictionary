import { Expose, plainToClass } from '@nestjs/class-transformer';
import { IsEnum, IsNotEmpty, validateSync } from '@nestjs/class-validator';
import { InternalServerErrorException } from '@nestjs/common';

export enum Environment {
  DEVELOPMENT = 'development',
  PRODUCTION = 'production',
}

export class EnvironmentVariables {
  @Expose()
  @IsEnum(Environment)
  NODE_ENV!: Environment;

  @IsNotEmpty()
  @Expose()
  PORT!: string;

  @IsNotEmpty()
  @Expose()
  DB_HOST!: string;

  @IsNotEmpty()
  @Expose()
  DB_PORT!: number;

  @IsNotEmpty()
  @Expose()
  DB_NAME!: string;

  @IsNotEmpty()
  @Expose()
  DB_USERNAME!: string;

  @IsNotEmpty()
  @Expose()
  DB_PASSWORD!: string;
}

export function validate(config: Record<string, unknown>) {
  const transformedConfig = plainToClass(EnvironmentVariables, config, {
    enableImplicitConversion: true,
    excludeExtraneousValues: true,
  });

  const errors = validateSync(transformedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    throw new InternalServerErrorException(errors.toString());
  }

  return transformedConfig;
}
