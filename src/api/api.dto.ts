import { IsString } from "@nestjs/class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional } from "class-validator";

export class CreateWordDefinitionDto {

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    word!: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    headrick?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    rae?: string;
}
