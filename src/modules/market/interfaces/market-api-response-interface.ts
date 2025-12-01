import { MarketItem } from "./market-items-interfaces";

export interface MarketApiResponse {
  success: boolean;
  items: MarketItem[];
}

export interface MarketPriceResponse {
  market_hash_name: string;
  tradable_price: number | null;
  non_tradable_price: number | null;
  currency: string;
}

export interface CachedMarketData {
  items: MarketPriceResponse[];
  cached_at: number;
}

export interface MarketServiceResponse {
  data: MarketPriceResponse[];
  source: 'cache' | 'api';
  cached_at: string | null;
}