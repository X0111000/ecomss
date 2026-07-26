import { IsString, IsEmail, IsOptional, IsNumber, MinLength } from 'class-validator';

export class CreateUserDto {
    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsNumber()
    age: number;

    @IsString()
    @MinLength(5)
    password: string;

    @IsString()
    role: string;
}
