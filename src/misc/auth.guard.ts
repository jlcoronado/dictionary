import { Request } from 'express';
import { Reflector } from '@nestjs/core';
import { timingSafeEqual } from 'node:crypto';
import { ConfigService } from '@nestjs/config';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';

/**
 * An authentication guard to check API Key
 */
@Injectable()
export default class AuthGuard implements CanActivate {
  constructor(
    private readonly config: ConfigService,
    private readonly reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    if (
      this.reflector.get<boolean>(
        'allowUnauthorizedRequest',
        context.getHandler(),
      )
    ) {
      return true;
    }
    const key = this.#extractKeyFromHeader(request);
    if (!key) {
      throw new UnauthorizedException('Unauthorized');
    }
    const keys = this.#getAPIKeys();
    return this.#validateAPIKey(key, keys);
  }

  /**
   *
   * Method to get all the available API Keys
   *
   * @returns A record of all the API keys
   */
  #getAPIKeys() {
    let keys = this.config.get<string>('API_KEYS');
    try {
      keys = JSON.parse(keys);
      return keys as unknown as Array<{
        owner: string;
        key: string;
        hash: string;
      }>;
    } catch (err) {
      console.error('An error occurred while trying to get API Keys');
      throw new InternalServerErrorException('Internal Server Error');
    }
  }

  /**
   *
   * Method to extract the API key from headers
   *
   * @param request The Http request
   * @returns The API Key from the headers, if available
   */
  #extractKeyFromHeader(request: Request) {
    return (request.headers['x-api-key'] as string) || '';
  }

  /**
   *
   * Method used to validate an API key
   *
   * @param key The API key from the headers
   * @param keys A collection of all the available API keys
   * @returns `boolean` Whether the key is valid or not
   */
  #validateAPIKey(
    key: string,
    keys: Array<{ owner: string; key: string; hash: string }>,
  ) {
    const [lookupKey, encodedInfo, hash] = key.split('.');
    if (!lookupKey || !encodedInfo || !hash) {
      throw new UnauthorizedException('Unauthorized');
    }
    const lookedUpKey = keys.find((k) => k.key === lookupKey);
    if (!lookedUpKey) {
      throw new UnauthorizedException('Unauthorized');
    }
    return timingSafeEqual(
      Buffer.from(hash, 'base64'),
      Buffer.from(lookedUpKey.hash, 'base64'),
    );
  }
}
