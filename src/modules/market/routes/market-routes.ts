import { Hono } from 'hono';
import { MarketController } from '../controllers/market-controller';
import { MarketService } from '../services/market-service';
import { MarketRepository } from '../repositories/market-repository';
import { HttpClient } from '../../../infrastructure/http/client';
import { CacheRepository } from '../../../infrastructure/cache/redis';

const httpClient = new HttpClient();
const cacheRepo = new CacheRepository();
const marketRepo = new MarketRepository(httpClient, cacheRepo);
const marketService = new MarketService(marketRepo);
const marketController = new MarketController(marketService);

export const marketRoutes = new Hono();

marketRoutes.get('/min-prices', (c) => marketController.getMinPrices(c));