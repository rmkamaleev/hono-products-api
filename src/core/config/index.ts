export const config = {
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5433'),
    database: process.env.DB_NAME || 'market_api',
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
  },
  redis: {
    url: process.env.REDIS_URL || 'redis://localhost:6379'
  },
  api: {
    defaultAppId: '730',
    defaultCurrency: 'EUR',
    port: parseInt(process.env.PORT || '3000'),
    baseUrl: process.env.SKINPORT_API_BASE_URL || 'https://api.skinport.com'
  }
};