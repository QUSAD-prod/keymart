import { reactive, computed, watch } from 'vue'
import { getProduct } from './data/products'

export const cartItems = reactive(JSON.parse(localStorage.getItem('keymart-cart') || '[]'))

watch(cartItems, () => {
  localStorage.setItem('keymart-cart', JSON.stringify(cartItems))
}, { deep: true })

export const cartCount = computed(() => cartItems.reduce((sum, item) => sum + item.qty, 0))

export const cartTotal = computed(() =>
  cartItems.reduce((sum, item) => sum + getProduct(item.id).price * item.qty, 0)
)

export function addToCart(id) {
  const item = cartItems.find(item => item.id === id)
  if (item) {
    item.qty++
  } else {
    cartItems.push({ id, qty: 1 })
  }
}

export function removeFromCart(id) {
  const index = cartItems.findIndex(item => item.id === id)
  if (index !== -1) cartItems.splice(index, 1)
}

export function setQty(id, qty) {
  if (qty <= 0) return removeFromCart(id)
  const item = cartItems.find(item => item.id === id)
  if (item) item.qty = qty
}

export function clearCart() {
  cartItems.splice(0)
}
