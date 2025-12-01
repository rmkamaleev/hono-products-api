import { sql } from '../../../infrastructure/db/postgres';
import { Purchase } from '../interfaces/purchase-interfaces';

export class PurchaseRepository {
  async create(purchaseData: {
    user_id: number;
    product_id: number;
    quantity: number;
    total_price: number;
  }): Promise<Purchase> {
    const purchases = await sql`
      INSERT INTO purchases (user_id, product_id, quantity, total_price) 
      VALUES (${purchaseData.user_id}, ${purchaseData.product_id}, ${purchaseData.quantity}, ${purchaseData.total_price})
      RETURNING *
    `;
    return this.mapPurchase(purchases[0]);
  }

  async findByUserId(userId: number): Promise<Purchase[]> {
    const purchases = await sql`
      SELECT 
        p.id,
        p.user_id,
        p.product_id,
        p.quantity,
        p.total_price,
        p.created_at,
        pr.name as product_name,
        pr.price
      FROM purchases p
      JOIN products pr ON p.product_id = pr.id
      WHERE p.user_id = ${userId}
      ORDER BY p.created_at DESC
    `;
    return purchases.map(this.mapPurchase);
  }

  private mapPurchase(dbPurchase: any): Purchase {
    return {
      id: dbPurchase.id,
      user_id: dbPurchase.user_id,
      product_id: dbPurchase.product_id,
      quantity: dbPurchase.quantity,
      total_price: Number(dbPurchase.total_price),
      created_at: dbPurchase.created_at
    };
  }
}