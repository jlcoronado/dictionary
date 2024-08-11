import { ApiProperty } from "@nestjs/swagger";

export interface ICreateWordDefinitionResponse {
    message: string
}


export interface IGetWordDefinitionResponse {
    word: string
    definitions: string[]
}

export class GetWordDefinitionResponse implements IGetWordDefinitionResponse{

    @ApiProperty()
    word: string;

    @ApiProperty({isArray: true})
    definitions: string[];
}