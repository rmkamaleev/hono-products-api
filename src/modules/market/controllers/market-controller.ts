import { Context } from 'hono';
import { MarketService } from '../services/market-service';


export class MarketController {
  constructor(private marketService: MarketService) {}

  async getMinPrices(c: Context) {
    try {
      const result = await this.marketService.getMinPricesWithCache();
      
      return c.json({
        success: true,
        ...result
      });
    } catch (error) {
      console.error('Error in market controller:', error);
      return c.json({
        success: false,
        error: 'Failed to fetch min prices',
        details: error instanceof Error ? error.message : 'Unknown error'
      }, 500);
    }
  }
}