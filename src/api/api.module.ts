import { Module } from '@nestjs/common';
import { ApiController } from './api.controller';
import { ApiService } from './api.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DictionaryEntity } from './dictionary.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([DictionaryEntity])
  ],
  controllers: [ApiController],
  providers: [ApiService]
})
export class ApiModule {}
