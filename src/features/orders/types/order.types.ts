export interface UpdateOrderInput {
  status?: 'pending' | 'shipped' | 'delivered' | 'canceled' | 'refunded' | 'paid' | 'processing';
}
