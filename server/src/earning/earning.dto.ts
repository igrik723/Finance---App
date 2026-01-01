import { IsDateString, IsNumber, IsOptional, IsString } from "class-validator";

export class EarningDto {
    @IsString()
    name: string

    @IsNumber()
    price: number

    @IsDateString()
    date: Date

    @IsString()
    @IsOptional()
    createdAt?: string
}