export const FREE_SHIPPING_THRESHOLD = 40;
export const SHIPPING_COST = 2;

/** Shipping cost for a given cart subtotal (Box Now). */
export function getShippingCost(subtotal: number): number {
    if (!Number.isFinite(subtotal) || subtotal <= 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
}

/** Amount still needed to reach the free shipping threshold. */
export function getRemainingForFreeShipping(subtotal: number): number {
    if (!Number.isFinite(subtotal)) return FREE_SHIPPING_THRESHOLD;
    return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
}
