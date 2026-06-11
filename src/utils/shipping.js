export const FREE_SHIPPING_THRESHOLD = 3500
export const SHIPPING_FEE = 200

export const getShippingCost = (subtotal) => (subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE)
