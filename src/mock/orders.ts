import type { Order } from '../types'

export const orders: Order[] = [
  {
    id: '100245',
    customerId: 'c1',
    total: 1299.9,
    paymentMethod: 'cartao',
    status: 'Em separacao',
    createdAt: '2025-02-12',
    items: [
      { productId: 'p1', quantity: 1, price: 189.9 },
      { productId: 'p7', quantity: 2, price: 469.9 },
    ],
  },
  {
    id: '100246',
    customerId: 'c2',
    total: 429,
    paymentMethod: 'pix',
    status: 'Recebido',
    createdAt: '2025-02-12',
    items: [{ productId: 'p3', quantity: 1, price: 429 }],
  },
  {
    id: '100247',
    customerId: 'c3',
    total: 299.9,
    paymentMethod: 'cartao',
    status: 'Enviado',
    createdAt: '2025-02-11',
    items: [{ productId: 'p4', quantity: 1, price: 299.9 }],
  },
  {
    id: '100248',
    customerId: 'c4',
    total: 159.9,
    paymentMethod: 'pix',
    status: 'Concluido',
    createdAt: '2025-02-09',
    items: [{ productId: 'p8', quantity: 1, price: 159.9 }],
  },
]
