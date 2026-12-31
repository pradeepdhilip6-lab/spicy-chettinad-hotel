import { ADD_ONS } from '../data/menu.js'

export const FREE_DELIVERY_ABOVE = 799
export const DELIVERY_FEE = 49
export const GST_RATE = 0.05
export const PROMO_CODE = 'SPICY10'
export const PROMO_RATE = 0.1

export function getAddOnNames(addOnIds = []) {
  return ADD_ONS.filter((a) => addOnIds.includes(a.id)).map((a) => a.name)
}

export function itemUnitPrice(item) {
  const addOnTotal = ADD_ONS.filter((a) => (item.addOnIds || []).includes(a.id)).reduce(
    (sum, a) => sum + a.price,
    0,
  )
  return item.price + addOnTotal
}

export function getCartTotals(cart, orderMode, promoApplied) {
  const subtotal = cart.reduce((sum, item) => sum + itemUnitPrice(item) * item.quantity, 0)
  const discount = promoApplied ? Math.round(subtotal * PROMO_RATE) : 0
  const deliveryFee =
    orderMode === 'delivery' && subtotal > 0 && subtotal < FREE_DELIVERY_ABOVE ? DELIVERY_FEE : 0
  const gst = Math.round((subtotal - discount) * GST_RATE)
  const total = subtotal - discount + deliveryFee + gst
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_ABOVE - subtotal)

  return { subtotal, discount, deliveryFee, gst, total, itemCount, amountToFreeDelivery }
}
