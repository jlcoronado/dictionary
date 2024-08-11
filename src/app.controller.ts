import { Body, Controller, ForbiddenException, Get, Post } from "@nestjs/common";
import { AllowUnauthorizedRequest, Sender } from "./misc";
import genAPIKey from "./utils/gen-api-key";

@Controller()
export default class AppController {

    @AllowUnauthorizedRequest()
    @Get('/healthz')
    healthCheck() {
        return {message: 'Ping'};
    }
    
    @Post('key')
    async generateAPIKey(
      @Body() body: Record<string, string>,
      @Sender() sender: string,
    ) {
      if (sender !== 'root') {
        throw new ForbiddenException('Not allowed');
      }
      const key = genAPIKey(body);
      //TODO: Add the key to our records
      return { data: key, message: 'Generated' };
    }
}