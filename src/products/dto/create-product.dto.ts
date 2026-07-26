import {
  IsString,
  IsNumber,
  IsOptional,
  IsArray,
  Min,
  IsPositive,
  IsBoolean,
  MinLength,
  isString,
} from 'class-validator';

export class CreateProductDto {
  
  @IsString()
  cretorName: string;

  @IsString()
  @MinLength(3)
  productName: string;

  @IsString()
  @IsOptional()
  productDescription?: string;

  @IsNumber()
  @IsPositive()
  price: number;

  @IsString()
  category: string;

  @IsNumber()
  @Min(0)
  stock: number;

  @IsString()
  @IsOptional()
  sku?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @IsString()
  @IsOptional()
  image?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
