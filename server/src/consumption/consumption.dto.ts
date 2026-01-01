import { IsDate, IsDateString, IsNumber, IsOptional, IsString } from "class-validator"

export class ConsumptionDto {
    @IsString()
    name: string

    @IsNumber()
    price: number

    @IsString()
    categoryId: string

    @IsDateString()
    date: Date

    @IsString()
    @IsOptional()
    createdAt?:string

}