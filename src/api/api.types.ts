import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export interface ICreateWordDefinitionResponse {
    message: string
}


export interface IGetWordDefinitionResponse {
    word: string
    headrick: string
    rae: string[]
}

export class GetWordDefinitionResponse implements IGetWordDefinitionResponse{

    @ApiProperty({example: 'abandonismo'})
    word: string;

    @ApiProperty({example: 'ropende a dejarse quitar aquello q'})
    headrick: string;


    @ApiProperty({isArray: true, example: [
        " 1. Gral. Actitud del que propende a dejarse quitar aquello que le pertenece. No entiendo ese abandonismo, siempre le quitan todo.",
        " 2. Gral. Condición que se caracteriza por renunciar, sin lucha, a opiniones, servicios o bienes. ",
        " 3. Int. púb. Política anticolonial o antimilitar tendiente a abandonar regiones conquistadas o que se encuentran en conflagración."
    ]})
    rae: string[];
}