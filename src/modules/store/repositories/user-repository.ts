import { sql } from '../../../infrastructure/db/postgres';
import { User } from '../interfaces/user-interface';

export class UserRepository {
  async findById(id: number): Promise<User | null> {
    const users = await sql`
      SELECT * FROM users WHERE id = ${id}
    `;
    return users[0] ? this.mapUser(users[0]) : null;
  }

  async findByIdForUpdate(id: number): Promise<User | null> {
    const users = await sql`
      SELECT * FROM users WHERE id = ${id} FOR UPDATE
    `;
    return users[0] ? this.mapUser(users[0]) : null;
  }

  async updateBalance(userId: number, newBalance: number): Promise<void> {
    await sql`
      UPDATE users SET balance = ${newBalance} WHERE id = ${userId}
    `;
  }

  private mapUser(dbUser: any): User {
    return {
      id: dbUser.id,
      username: dbUser.username,
      email: dbUser.email,
      balance: Number(dbUser.balance),
      created_at: dbUser.created_at
    };
  }
}