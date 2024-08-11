import { IsString } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";

export class CreateWordDefinitionDto {

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    word!: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    definition!: string;
}