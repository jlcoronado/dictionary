import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export interface ICreateWordDefinitionResponse {
    message: string
}
export interface IGetWordDefinitionResponse {
    word: string
    headrick: string
    rae: string
}

export interface IApiWordDefinitionResponse {
   wordsAndDefintions: IGetWordDefinitionResponse[]
   count: number
}


class WordAndDefinition {
    @ApiProperty({ type: String, description: 'The word being defined', example: 'abandono de acción' })
    word: string;
  
    @ApiProperty({ type: String, nullable: true, description: 'Headrick definition, if any', example: null })
    headrick: string | null;
  
    @ApiProperty({ type: String, description: 'Definition from RAE', example: "<div><h1>abandono</h1></div><div> <span>1</span>..." })
    rae: string;
  }
  
  class WordsAndDefinitionsData {
    @ApiProperty({ type: [WordAndDefinition], description: 'List of words and their definitions' })
    wordsAndDefintions: WordAndDefinition[];
  
    @ApiProperty({ type: Number, description: 'The total count of words and definitions', example: 1})
    count: number;
  }
  
  export class WordsAndDefinitionsResponse {
    @ApiProperty({ type: Number, description: 'HTTP Status code', example: 200 })
    statusCode: number;
  
    @ApiProperty({ type: Boolean, description: 'Indicates success of the request', example: true })
    success: boolean;
  
    @ApiProperty({ type: WordsAndDefinitionsData, description: 'Data containing words and their definitions' })
    data: WordsAndDefinitionsData;
  }