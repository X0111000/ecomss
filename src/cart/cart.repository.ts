import { Injectable, NotFoundException } from '@nestjs/common';
import { Cart, CartItem } from './cart.interface';

@Injectable()
export class CartRepository {
  private readonly carts = new Map<string, Cart>();

  async findOne(userId: string): Promise<Cart | undefined> {
    return this.carts.get(userId);
  }

  async create(userId: string): Promise<Cart> {
    const now = new Date();
    const cart: Cart = {
      id: crypto.randomUUID(),
      userId,
      items: [],
      createdAt: now,
      updatedAt: now,
    };
    this.carts.set(userId, cart);
    return cart;
  }

  async save(cart: Cart): Promise<Cart> {
    cart.updatedAt = new Date();
    this.carts.set(cart.userId, cart);
    return cart;
  }

  async remove(userId: string): Promise<void> {
    const existed = this.carts.delete(userId);
    if (!existed) {
      throw new NotFoundException(`Cart for user ${userId} not found`);
    }
  }
}
