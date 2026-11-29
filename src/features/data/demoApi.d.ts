import type { Categoria, Pedido, Producto } from '../../types/index.ts'

export function fetchMenu(): Promise<{
  categories: Categoria[]
  products: Producto[]
}>
export function saveCategory(
  category: Omit<Categoria, 'id'> & { id?: string },
): Promise<Categoria>
export function setCategoryVisibility(
  id: string,
  isVisible: boolean,
): Promise<Categoria>
export function deleteCategory(id: string): Promise<string>
export function saveProduct(
  product: Omit<Producto, 'id'> & { id?: string },
): Promise<Producto>
export function setProductVisibility(
  id: string,
  isVisible: boolean,
): Promise<Producto>
export function duplicateProduct(id: string): Promise<Producto>
export function deleteProduct(id: string): Promise<string>
export function fetchOrders(): Promise<Pedido[]>
export function fetchOrderHistory(): Promise<Pedido[]>
export function createOrder(
  draft: Omit<Pedido, 'id' | 'status' | 'createdAt'>,
): Promise<Pedido>
export function finalizeOrder(payment: {
  orderId: string
  paymentMethod: string
}): Promise<Pedido>
export function fetchOpenCash(): Promise<Record<string, unknown> | null>
export function openCash(input: {
  name: string
  initialAmount: number
}): Promise<Record<string, unknown>>
export function closeCash(): Promise<Record<string, unknown>>
