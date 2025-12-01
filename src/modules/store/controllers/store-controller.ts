import { Context } from 'hono';
import { z } from 'zod';
import { StoreService } from '../services/store-service';

const purchaseSchema = z.object({
  user_id: z.number().int().positive(),
  product_id: z.number().int().positive(),
  quantity: z.number().int().positive().min(1).max(100).default(1)
});

const userIdSchema = z.object({
  user_id: z.string().regex(/^\d+$/).transform(Number)
});

export class StoreController {
  constructor(private storeService: StoreService) {}

  async getProducts(c: Context) {
    try {
      const products = await this.storeService.getAllProducts();
      return c.json({
        success: true,
        data: products
      });
    } catch (error) {
      console.error('Error getting products:', error);
      return c.json({
        success: false,
        error: 'Failed to fetch products'
      }, 500);
    }
  }

  async purchaseProduct(c: Context) {
    try {
      const body = await c.req.json();
      
      const validationResult = purchaseSchema.safeParse(body);
      if (!validationResult.success) {
        return c.json({
          success: false,
          error: 'Invalid request data',
          details: validationResult.error
        }, 400);
      }

      const result = await this.storeService.purchaseProduct(validationResult.data);

      return c.json({
        success: true,
        message: `Successfully purchased ${result.product.quantity} x ${result.product.name}`,
        data: result
      });

    } catch (error) {
      console.error('Error purchasing product:', error);
      
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      return c.json({
        success: false,
        error: 'Purchase failed',
        details: errorMessage
      }, 400);
    }
  }

  async getUserPurchases(c: Context) {
    try {
      const { user_id } = userIdSchema.parse(c.req.param());
      
      const purchases = await this.storeService.getUserPurchases(user_id);
      
      return c.json({
        success: true,
        data: purchases
      });

    } catch (error) {
      console.error('Error getting user purchases:', error);
      return c.json({
        success: false,
        error: 'Failed to fetch purchases'
      }, 500);
    }
  }

  async getUser(c: Context) {
    try {
      const { user_id } = userIdSchema.parse(c.req.param());
      
      const user = await this.storeService.getUser(user_id);
      
      return c.json({
        success: true,
        data: user
      });

    } catch (error) {
      console.error('Error getting user:', error);
      
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      return c.json({
        success: false,
        error: 'Failed to fetch user',
        details: errorMessage
      }, 404);
    }
  }
}