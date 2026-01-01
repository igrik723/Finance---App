import { IsDate, IsDateString, IsNumber, IsOptional, IsString } from "class-validator"

export class ConsumptionCategoryDto {
    @IsString()
    name: string
}