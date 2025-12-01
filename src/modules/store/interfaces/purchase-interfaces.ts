export interface Purchase {
  id: number;
  user_id: number;
  product_id: number;
  quantity: number;
  total_price: number;
  created_at: Date;
}

export interface PurchaseRequest {
  user_id: number;
  product_id: number;
  quantity: number;
}

export interface PurchaseResult {
  purchase: Purchase;
  new_balance: number;
  product: {
    id: number;
    name: string;
    price: number;
    quantity: number;
  };
}