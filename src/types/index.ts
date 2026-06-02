export interface Product {
  id: string
  name: string
  nameAr?: string
  category: string
  price: number
  originalPrice?: number
  image: string
  images?: string[]
  description: string
  rating: number
  reviewCount: number
  colors: string[]
  sizes: string[]
  badge?: string
}

export interface CartItem {
  product: Product
  quantity: number
  size: string
  color: string
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
}

export interface Address {
  fullName: string
  phone: string
  email: string
  street: string
  city: string
  region: string
  postalCode: string
  country: string
}

export interface Order {
  id: string
  items: CartItem[]
  shipping: Address
  shippingMethod: string
  subtotal: number
  shippingCost: number
  total: number
  status: string
  date: string
}
