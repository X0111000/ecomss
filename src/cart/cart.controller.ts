import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CartService } from './cart.service';
import type { Cart } from './cart.interface';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateQuantityDto } from './dto/update-quantity.dto';

@Controller('carts')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get(':userId')
  getCart(@Param('userId') userId: string): Promise<Cart> {
    return this.cartService.getCart(userId);
  }

  @Post(':userId/items')
  addItem(
    @Param('userId') userId: string,
    @Body() dto: AddItemDto,
  ): Promise<Cart> {
    return this.cartService.addItem(userId, dto);
  }

  @Put(':userId/items/:productId')
  updateQuantity(
    @Param('userId') userId: string,
    @Param('productId') productId: string,
    @Body() dto: UpdateQuantityDto,
  ): Promise<Cart> {
    return this.cartService.updateItemQuantity(userId, productId, dto.quantity);
  }

  @Delete(':userId/items/:productId')
  removeItem(
    @Param('userId') userId: string,
    @Param('productId') productId: string,
  ): Promise<Cart> {
    return this.cartService.removeItem(userId, productId);
  }

  @Delete(':userId/clear')
  clear(@Param('userId') userId: string): Promise<Cart> {
    return this.cartService.clear(userId);
  }

  @Get(':userId/total')
  getTotal(@Param('userId') userId: string): Promise<{ total: number }> {
    return this.cartService.getCart(userId).then((cart) => ({
      total: this.cartService.getTotal(cart),
    }));
  }
}
