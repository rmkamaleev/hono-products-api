import { sql } from '../../../infrastructure/db/postgres';
import { Product } from '../interfaces/product-interface';

export class ProductRepository {
  async findAll(): Promise<Product[]> {
    const products = await sql`
      SELECT * FROM products WHERE stock > 0 ORDER BY name
    `;
    return products.map(this.mapProduct);
  }

  async findById(id: number): Promise<Product | null> {
    const products = await sql`
      SELECT * FROM products WHERE id = ${id}
    `;
    return products[0] ? this.mapProduct(products[0]) : null;
  }

  async findByIdForUpdate(id: number): Promise<Product | null> {
    const products = await sql`
      SELECT * FROM products WHERE id = ${id} FOR UPDATE
    `;
    return products[0] ? this.mapProduct(products[0]) : null;
  }

  async updateStock(productId: number, newStock: number): Promise<void> {
    await sql`
      UPDATE products SET stock = ${newStock} WHERE id = ${productId}
    `;
  }

  private mapProduct(dbProduct: any): Product {
    return {
      id: dbProduct.id,
      name: dbProduct.name,
      description: dbProduct.description,
      price: Number(dbProduct.price),
      stock: dbProduct.stock,
      created_at: dbProduct.created_at
    };
  }
}