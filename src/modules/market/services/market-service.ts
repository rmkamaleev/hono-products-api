import { config } from '../../../core/config/index';
import { MarketRepository } from '../repositories/market-repository';
import { MarketPriceResponse, MarketServiceResponse } from '../interfaces/market-api-response-interface';
import { MarketItem, MinPriceItem } from '../interfaces/market-items-interfaces';

export class MarketService {
  constructor(private marketRepo: MarketRepository) {}

  async getMinPrices(): Promise<MinPriceItem[]> {
    try {
      const [tradableItems, nonTradableItems] = await Promise.all([
        this.marketRepo.fetchItems(true),
        this.marketRepo.fetchItems(false)
      ]);

      const results: MinPriceItem[] = [];

      const minTradable = this.findMinPriceItem(tradableItems, true);
      if (minTradable) {
        results.push(minTradable);
      }

      const minNonTradable = this.findMinPriceItem(nonTradableItems, false);
      if (minNonTradable) {
        results.push(minNonTradable);
      }

      return results;
    } catch (error) {
      console.error('Error getting min prices:', error);
      throw error;
    }
  }

  private findMinPriceItem(items: MarketItem[], isTradable: boolean): MinPriceItem | null {
    if (!items.length) return null;

    const validItems = items.filter(item => 
      item.min_price !== null && 
      item.min_price > 0
    );

    if (!validItems.length) return null;

    const minPriceItem = validItems.reduce((min, item) => 
      item.min_price < min.min_price ? item : min
    );

    return {
      market_hash_name: minPriceItem.market_hash_name,
      min_price: minPriceItem.min_price,
      is_tradable: isTradable
    };
  }

  async getMinPricesWithCache(): Promise<MarketServiceResponse> {
    const cachedData = await this.marketRepo.getCachedMinPrices();
    
    if (cachedData && cachedData.items.length > 0) {
      return {
        data: cachedData.items,
        source: 'cache',
        cached_at: new Date(cachedData.cached_at * 1000).toISOString()
      };
    }

    const minPrices = await this.getMinPrices();
    
    const priceMap = new Map<string, MarketPriceResponse>();

    for (const item of minPrices) {
      if (!priceMap.has(item.market_hash_name)) {
        priceMap.set(item.market_hash_name, {
          market_hash_name: item.market_hash_name,
          tradable_price: null,
          non_tradable_price: null,
          currency: config.api.defaultCurrency
        });
      }

      const priceItem = priceMap.get(item.market_hash_name)!;
      if (item.is_tradable) {
        priceItem.tradable_price = item.min_price;
      } else {
        priceItem.non_tradable_price = item.min_price;
      }
    }

    const responseData = Array.from(priceMap.values());

    const filteredData = responseData.filter(item => 
      item.tradable_price !== null || item.non_tradable_price !== null
    );

    if (filteredData.length > 0) {
      await this.marketRepo.cacheMinPrices(minPrices);
    }

    return {
      data: filteredData,
      source: 'api',
      cached_at: null
    };
  }
}