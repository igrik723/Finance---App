import { IsEmail, IsOptional, IsString, MinLength } from "class-validator"

export class UserDto {
    @IsOptional()
    @IsEmail()
    email?: string

    @IsOptional()
    @IsString()
    name?: string

    @IsOptional()
    @IsString()
    @MinLength(6, {
        message: 'password must be at leats 6 characters long'
    })
    password?: string

}
