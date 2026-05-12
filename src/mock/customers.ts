import type { Customer } from '../types'

export const customers: Customer[] = [
  { id: 'c1', name: 'João Martins', email: 'joao.martins@email.com', phone: '(11) 98888-2211', totalOrders: 6, lastPurchase: '2025-02-10' },
  { id: 'c2', name: 'Fernanda Lima', email: 'fernanda.lima@email.com', phone: '(21) 97777-1122', totalOrders: 3, lastPurchase: '2025-01-18' },
  { id: 'c3', name: 'Carlos Souza', email: 'carlos.souza@email.com', phone: '(31) 99944-7788', totalOrders: 8, lastPurchase: '2025-02-01' },
  { id: 'c4', name: 'Mariana Alves', email: 'mariana.alves@email.com', phone: '(19) 98888-0000', totalOrders: 2, lastPurchase: '2025-01-28' },
]
