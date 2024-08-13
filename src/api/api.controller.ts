import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiService } from './api.service';
import { CreateWordDefinitionDto } from './api.dto';
import { GetWordDefinitionResponse, ICreateWordDefinitionResponse, IGetWordDefinitionResponse } from './api.types';
import { ApiBadRequestResponse, ApiNotFoundResponse, ApiOkResponse, ApiSecurity } from '@nestjs/swagger';
import { AllowUnauthorizedRequest } from 'src/misc';

@Controller()
export class ApiController {

    constructor(
        private readonly apiService: ApiService,
    ) {}

    @AllowUnauthorizedRequest()
    @Get('/words/:word')
    @ApiOkResponse({
        type: GetWordDefinitionResponse,
        isArray: true,
    })
    @ApiBadRequestResponse({
        description: 'Minimum 4 letter word is required' 
    })
    @ApiNotFoundResponse({
        description: 'The given word not found in the dictionary' 
    })
    async getWordDefinition(@Param('word') word: string): Promise<IGetWordDefinitionResponse[]> {
        return this.apiService.getWordDefiniton(word);
    }

    @Post('/words')
    async createWordsDefinition(@Body() arg: CreateWordDefinitionDto[]): Promise<ICreateWordDefinitionResponse> {
        return this.apiService.createWordDefinition(arg);
    }
    
 }
