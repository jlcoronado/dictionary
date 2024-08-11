import { SetMetadata } from '@nestjs/common';
/**
 *
 * A decorator to allow a request to pass without authentication
 *
 * @returns `CustomDecorator`
 */
export default function AllowUnauthorizedRequest() {
  return SetMetadata('allowUnauthorizedRequest', true);
}
