import { IsString, IsNumber, Min, IsPositive } from 'class-validator';

export class AddItemDto {
  @IsString()
  productId: string;

  @IsString()
  name: string;

  @IsNumber()
  @IsPositive()
  price: number;

  @IsNumber()
  @Min(1)
  quantity: number;
}
