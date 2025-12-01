import { HttpClient } from '../../../infrastructure/http/client';
import { CacheRepository } from '../../../infrastructure/cache/redis';
import { config } from '../../../core/config/index';
import {MarketItem, MinPriceItem } from '../interfaces/market-items-interfaces';
import { CachedMarketData, MarketApiResponse, MarketPriceResponse } from '../interfaces/market-api-response-interface';

export class MarketRepository {
  private readonly CACHE_KEY = 'market:min_prices';
  
  constructor(
    private httpClient: HttpClient,
    private cacheRepo: CacheRepository
  ) {}

  async fetchItems(isTradable: boolean): Promise<MarketItem[]> {
    const params = {
      app_id: config.api.defaultAppId,
      currency: config.api.defaultCurrency,
      tradable: isTradable.toString()
    };

    const data: MarketItem[] = await this.httpClient.get('/v1/items', params);
    return data;
  }

  async getCachedMinPrices(): Promise<CachedMarketData | null> {
    return this.cacheRepo.get<CachedMarketData>(this.CACHE_KEY);
  }

  async cacheMinPrices(items: MinPriceItem[]): Promise<void> {
    const cachedAt = Math.floor(Date.now() / 1000);
    
    const priceMap = new Map<string, MarketPriceResponse>();

    for (const item of items) {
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

    const cachedData: CachedMarketData = {
      items: Array.from(priceMap.values()),
      cached_at: cachedAt
    };

    await this.cacheRepo.set(this.CACHE_KEY, cachedData);
  }
}