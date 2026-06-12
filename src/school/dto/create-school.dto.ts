import { IsInt, IsPositive, IsString, Min, min, MinLength } from "class-validator";

export class CreateSchoolDto {

    @IsInt()
    @IsPositive()
    @Min(1)
    numberInList!: number;
    
    @IsString()
    @MinLength(1)
    name!: string;
}
