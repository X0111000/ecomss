import { Injectable, NotFoundException } from '@nestjs/common';
import { CartRepository } from './cart.repository';
import { Cart, CartItem } from './cart.interface';

@Injectable()
export class CartService {
  constructor(private readonly cartRepository: CartRepository) {}

  private async getOrCreate(userId: string): Promise<Cart> {
    return (await this.cartRepository.findOne(userId)) ?? this.cartRepository.create(userId);
  }

  async getCart(userId: string): Promise<Cart> {
    const cart = await this.cartRepository.findOne(userId);
    if (!cart) {
      throw new NotFoundException(`Cart for user ${userId} not found`);
    }
    return cart;
  }

  async addItem(userId: string, item: CartItem): Promise<Cart> {
    const cart = await this.getOrCreate(userId);
    const existing = cart.items.find((i) => i.productId === item.productId);

    if (existing) {
      existing.quantity += item.quantity;
    } else {
      cart.items.push(item);
    }

    return this.cartRepository.save(cart);
  }

  async updateItemQuantity(userId: string, productId: string, quantity: number): Promise<Cart> {
    const cart = await this.getCart(userId);
    const item = cart.items.find((i) => i.productId === productId);
    if (!item) {
      throw new NotFoundException(`Product ${productId} not in cart`);
    }

    if (quantity <= 0) {
      cart.items = cart.items.filter((i) => i.productId !== productId);
    } else {
      item.quantity = quantity;
    }

    return this.cartRepository.save(cart);
  }

  async removeItem(userId: string, productId: string): Promise<Cart> {
    const cart = await this.getCart(userId);
    cart.items = cart.items.filter((i) => i.productId !== productId);
    return this.cartRepository.save(cart);
  }

  async clear(userId: string): Promise<Cart> {
    const cart = await this.getOrCreate(userId);
    cart.items = [];
    return this.cartRepository.save(cart);
  }

  getTotal(cart: Cart): number {
    return cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }
}
