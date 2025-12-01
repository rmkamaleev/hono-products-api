import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { cors } from 'hono/cors';
import { marketRoutes } from './modules/market/routes/market-routes';
import { storeRoutes } from './modules/store/routes/store-routes';
import { initDatabase } from './infrastructure/db/postgres';
import { connectRedis } from './infrastructure/cache/redis';
import { config } from './core/config/index';

const app = new Hono();

app.use('*', cors());
app.use('*', async (c, next) => {
  console.log(`${c.req.method} ${c.req.url}`);
  await next();
});

app.route('/api/market', marketRoutes);
app.route('/api/store', storeRoutes);

app.get('/health', (c) => {
  return c.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    services: {
      database: 'connected',
      redis: 'connected'
    }
  });
});

const port = config.api.port;

const startServer = async () => {
  try {
    await initDatabase();
    
    await connectRedis();
    
    serve({
      fetch: app.fetch,
      port
    }, (info) => {
      console.log(`Server is running on http://localhost:${info.port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();