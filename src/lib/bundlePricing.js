/**
 * Shared bundle quantity pricing helpers used by both the JS catalogue/cart
 * and the TS city booking checkout / API route.
 */

export const DEEP_WASHROOM_BUNDLE_PRICING = Object.freeze({
  1: 389,
  2: 599,
  3: 899,
  4: 1198,
  5: 1497,
  6: 1796,
  7: 2096,
  8: 2395,
  9: 2695,
  10: 2994,
});

export const BASIC_WASHROOM_BUNDLE_PRICING = Object.freeze({
  1: 189,
  2: 378,
});

/**
 * Computes the base service subtotal for a given quantity using an optional
 * bundle pricing lookup table. Falls back cleanly to unitPrice * qty when no
 * table is present. For quantities above the highest table tier, extends from
 * the highest tier using its marginal per-unit step.
 */
export function getBundleBasePrice(unitPrice, bundlePricing, quantity) {
  const safeUnit = Number(unitPrice) || 0;
  const qty = Math.max(1, Math.floor(Number(quantity) || 1));

  if (!bundlePricing || typeof bundlePricing !== 'object') {
    return safeUnit * qty;
  }

  if (Object.prototype.hasOwnProperty.call(bundlePricing, qty)) {
    return Number(bundlePricing[qty]);
  }

  const numericKeys = Object.keys(bundlePricing)
    .map(Number)
    .filter((n) => Number.isInteger(n) && n > 0)
    .sort((a, b) => a - b);

  if (numericKeys.length === 0) {
    return safeUnit * qty;
  }

  const maxKey = numericKeys[numericKeys.length - 1];
  if (qty > maxKey) {
    const maxPrice = Number(bundlePricing[maxKey]);
    const prevKey = numericKeys.length >= 2 ? numericKeys[numericKeys.length - 2] : 0;
    const prevPrice = prevKey > 0 ? Number(bundlePricing[prevKey]) : 0;
    const step = prevKey > 0 && maxKey > prevKey
      ? Math.round((maxPrice - prevPrice) / (maxKey - prevKey))
      : safeUnit;
    return maxPrice + (qty - maxKey) * step;
  }

  return safeUnit * qty;
}

/**
 * Computes the full line subtotal for a cart tier item (bundle base price +
 * per-unit add-ons total * quantity). Backwards compatible with legacy cart
 * items that baked add-ons into tier.price without addonsTotal.
 */
export function getCartLineSubtotal(tier, quantity) {
  if (!tier) return 0;
  const qty = Math.max(1, Math.floor(Number(quantity) || 1));
  const baseSubtotal = getBundleBasePrice(tier.price, tier.bundlePricing, qty);
  const addonsUnitTotal = Number(tier.addonsTotal) || 0;
  return baseSubtotal + addonsUnitTotal * qty;
}

/**
 * Computes the undiscounted regular subtotal and savings for a line item.
 */
export function getBundleSavings(unitPrice, bundlePricing, quantity) {
  const safeUnit = Number(unitPrice) || 0;
  const qty = Math.max(1, Math.floor(Number(quantity) || 1));
  const regularTotal = safeUnit * qty;
  const bundleTotal = getBundleBasePrice(safeUnit, bundlePricing, qty);
  return {
    regularTotal,
    bundleTotal,
    savings: Math.max(0, regularTotal - bundleTotal),
  };
}

/**
 * Returns a dynamic upsell tip for the next quantity step
 * (currentQty -> currentQty + 1) when bundlePricing is configured.
 * Falls back to static item.tip when no bundlePricing is present.
 * Returns null once currentQty reaches maxQuantity.
 */
export function getBundleTip(item, currentQty = 1) {
  if (!item) return null;

  if (!item.bundlePricing || typeof item.bundlePricing !== 'object') {
    return item.tip || null;
  }

  const qty = Math.max(1, Math.floor(Number(currentQty) || 1));
  const maxQuantity = Number(item.maxQuantity) || 10;

  if (qty >= maxQuantity) {
    return null;
  }

  const nextQty = qty + 1;
  const currentTotal = getBundleBasePrice(item.price, item.bundlePricing, qty);
  const nextTotal = getBundleBasePrice(item.price, item.bundlePricing, nextQty);
  const extraCost = nextTotal - currentTotal;

  if (extraCost <= 0) {
    return null;
  }

  const unitLabel = item.quantityUnitLabel?.singular || 'unit';
  return `Add 1 more ${unitLabel} for only +₹${extraCost.toLocaleString('en-IN')} extra! (${nextQty} for ₹${nextTotal.toLocaleString('en-IN')})`;
}
