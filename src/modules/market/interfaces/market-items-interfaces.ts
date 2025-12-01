export interface MarketItem {
  market_hash_name: string;
  currency: string;
  suggested_price: number;
  item_page: string;
  market_page: string;
  min_price: number;
  max_price: number;
  mean_price: number;
  quantity: number;
  created_at: number;
  updated_at: number;
}

export interface MinPriceItem {
  market_hash_name: string;
  min_price: number;
  is_tradable: boolean;
}

export interface CachedMarketData {
  items: MarketPriceResponse[];
  cached_at: number;
}

export interface MarketPriceResponse {
  market_hash_name: string;
  tradable_price: number | null;
  non_tradable_price: number | null;
  currency: string;
}

export interface ValidatedMarketPriceResponse {
  market_hash_name: string;
  tradable_price: number | null;
  non_tradable_price: number | null;
  currency: string;
  has_valid_prices: boolean;
}

export class MarketPriceValidator {
  static isValidPrice(price: number | null): boolean {
    return price !== null && price > 0 && price < 1000000;
  }

  static hasValidPrices(item: MarketPriceResponse): boolean {
    return this.isValidPrice(item.tradable_price) || 
           this.isValidPrice(item.non_tradable_price);
  }
}