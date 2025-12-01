import { Hono } from 'hono';
import { UserRepository } from '../repositories/user-repository';
import { ProductRepository } from '../repositories/product-repository';
import { PurchaseRepository } from '../repositories/purchase-repository';
import { StoreService } from '../services/store-service';
import { StoreController } from '../controllers/store-controller';

const userRepo = new UserRepository();
const productRepo = new ProductRepository();
const purchaseRepo = new PurchaseRepository();
const storeService = new StoreService(userRepo, productRepo, purchaseRepo);
const storeController = new StoreController(storeService);

export const storeRoutes = new Hono();

storeRoutes.get('/products', (c) => storeController.getProducts(c));
storeRoutes.post('/buy', (c) => storeController.purchaseProduct(c));
storeRoutes.get('/user/:user_id/purchases', (c) => storeController.getUserPurchases(c));
storeRoutes.get('/user/:user_id', (c) => storeController.getUser(c));