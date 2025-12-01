import { UserRepository } from '../repositories/user-repository';
import { ProductRepository } from '../repositories/product-repository';
import { PurchaseRepository } from '../repositories/purchase-repository';
import { sql } from '../../../infrastructure/db/postgres';
import { Product } from '../interfaces/product-interface';
import { Purchase, PurchaseRequest, PurchaseResult } from '../interfaces/purchase-interfaces';
import { User } from '../interfaces/user-interface';

export class StoreService {
  constructor(
    private userRepo: UserRepository,
    private productRepo: ProductRepository,
    private purchaseRepo: PurchaseRepository
  ) {}

  async getAllProducts(): Promise<Product[]> {
    return this.productRepo.findAll();
  }

  async purchaseProduct(request: PurchaseRequest): Promise<PurchaseResult> {
    return sql.begin(async (sql) => {
      const user = await this.userRepo.findByIdForUpdate(request.user_id);
      if (!user) {
        throw new Error('User not found');
      }

      const product = await this.productRepo.findByIdForUpdate(request.product_id);
      if (!product) {
        throw new Error('Product not found');
      }

      if (product.stock < request.quantity) {
        throw new Error('Insufficient stock');
      }

      const totalPrice = product.price * request.quantity;

      if (user.balance < totalPrice) {
        throw new Error('Insufficient funds');
      }

      const newBalance = user.balance - totalPrice;
      const newStock = product.stock - request.quantity;

      await this.userRepo.updateBalance(user.id, newBalance);
      await this.productRepo.updateStock(product.id, newStock);

      const purchase = await this.purchaseRepo.create({
        user_id: user.id,
        product_id: product.id,
        quantity: request.quantity,
        total_price: totalPrice
      });

      return {
        purchase,
        new_balance: newBalance,
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: request.quantity
        }
      };
    });
  }

  async getUserPurchases(userId: number): Promise<Purchase[]> {
    return this.purchaseRepo.findByUserId(userId);
  }

  async getUser(userId: number): Promise<User> {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }
}