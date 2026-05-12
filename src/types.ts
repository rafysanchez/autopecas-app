export type VehicleType = 'carro' | 'moto'

export type CompatibleVehicle = {
  brand: string
  model: string
  years: number[]
}

export type Product = {
  id: string
  name: string
  code: string
  internalCode?: string
  price: number
  category: string
  vehicleType: VehicleType
  compatibleWith: CompatibleVehicle[]
  stock: number
  status: 'ativo' | 'inativo'
  images: string[]
  description: string
  badges?: string[]
}

export type Vehicle = {
  id: string
  type: VehicleType
  brand: string
  model: string
  year: number
  engine?: string
}

export type CartItem = {
  product: Product
  quantity: number
}

export type Customer = {
  id: string
  name: string
  email: string
  phone: string
  totalOrders: number
  lastPurchase: string
}

export type OrderItem = {
  productId: string
  quantity: number
  price: number
}

export type Order = {
  id: string
  customerId: string
  total: number
  paymentMethod: 'cartao' | 'pix'
  status: 'Recebido' | 'Em separacao' | 'Enviado' | 'Concluido'
  items: OrderItem[]
  createdAt: string
}

export type Report = {
  revenueByMonth: { month: string; value: number }[]
  ordersByDay: { day: string; value: number }[]
}
