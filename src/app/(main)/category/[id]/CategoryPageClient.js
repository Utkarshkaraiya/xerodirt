'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  X,
  Star,
  Clock,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Plus,
  Minus,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import {
  getBundleSavings,
  getBundleTip,
  getCartLineSubtotal,
} from '@/lib/bundlePricing';

export default function CategoryPageClient({ category, subCategories }) {
  const [activeSubCat, setActiveSubCat] = useState(subCategories[0]?.id || '');
  const [furnishingFilter, setFurnishingFilter] = useState('all');
  const [selectedTier, setSelectedTier] = useState(null);
  const [tierAddons, setTierAddons] = useState({});
  const { cartItems, addToCart, updateQuantity, removeFromCart, cartTotal, cartItemCount } =
    useCart();

  const activeSub =
    subCategories.find((s) => s.id === activeSubCat) || subCategories[0];

  const hasFurnishingOptions = activeSub?.tiers?.some((t) => t.furnishing);
  const hasExplicitPopular = activeSub?.tiers?.some((t) => t.popular);
  const visibleTiers =
    hasFurnishingOptions && furnishingFilter !== 'all'
      ? activeSub.tiers.filter((t) => t.furnishing === furnishingFilter)
      : activeSub?.tiers || [];

  const getTierKey = (serviceId, tierName) => `${serviceId}-${tierName}`;

  const getSelectedAddonObjects = (tierKey, tier) => {
    const selectedIds = tierAddons[tierKey] || [];
    return (tier.addons || []).filter((addon) => selectedIds.includes(addon.id));
  };

  const toggleAddon = (tierKey, addonId) => {
    setTierAddons((prev) => {
      const current = prev[tierKey] || [];
      const next = current.includes(addonId)
        ? current.filter((id) => id !== addonId)
        : [...current, addonId];
      return { ...prev, [tierKey]: next };
    });
  };

  const buildCartTier = (tierKey, tier) => {
    const chosen = getSelectedAddonObjects(tierKey, tier);
    if (chosen.length === 0) return tier;
    const addonsTotal = chosen.reduce((sum, a) => sum + a.price, 0);
    return {
      ...tier,
      name: `${tier.name} (+ ${chosen.map((a) => a.name).join(', ')})`,
      addonsTotal,
      selectedAddons: chosen,
    };
  };

  const getItemQuantity = (serviceId, tierName) => {
    const item = cartItems.find((i) => i.id === `${serviceId}-${tierName}`);
    return item ? item.quantity : 0;
  };

  return (
    <div className="flex flex-col bg-[#F8F7F1] text-[#202520]">
      {/* Ivory Page Hero */}
      <section className="border-b border-[#202520]/10 bg-[#F8F7F1] pb-10 pt-8 sm:pb-12 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs font-medium text-[#777D77]"
          >
            <Link href="/" className="hover:text-[#174C38]">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#202520]">{category.name}</span>
          </nav>

          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
              Service Catalog
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl lg:text-5xl">
              {category.name}
            </h1>
            <p className="mt-3 text-base text-[#777D77] sm:text-lg">
              {category.shortDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Main 3-Column Layout */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 rounded-3xl bg-[#F8F7F1] p-5 ring-1 ring-[#202520]/8">
              <p className="px-2 text-xs font-bold uppercase tracking-wider text-[#777D77]">
                Select a service
              </p>
              <nav className="mt-3 flex flex-row gap-2 overflow-x-auto lg:flex-col">
                {subCategories.map((sub) => {
                  const active = activeSubCat === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setActiveSubCat(sub.id)}
                      className={`flex shrink-0 cursor-pointer items-center gap-2.5 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-all ${
                        active
                          ? 'bg-[#174C38] text-white shadow-sm'
                          : 'bg-white text-[#202520] ring-1 ring-[#202520]/8 hover:border-[#174C38] hover:text-[#174C38]'
                      }`}
                    >
                      <span>{sub.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Tier Cards */}
          <div className="lg:col-span-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#202520]">
                {activeSub?.name}
              </h2>
              {hasFurnishingOptions && (
                <div className="inline-flex rounded-full bg-[#F8F7F1] p-1 ring-1 ring-[#202520]/8">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'unfurnished', label: 'Unfurnished' },
                    { id: 'furnished', label: 'Fully Furnished' },
                  ].map((tab) => {
                    const active = furnishingFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setFurnishingFilter(tab.id)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? 'bg-[#174C38] text-white shadow-sm'
                            : 'text-[#4B524B] hover:text-[#174C38]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="space-y-5">
              {visibleTiers.map((tier, i) => {
                const tierKey = getTierKey(activeSub.id, tier.name);
                const selectedAddonList = getSelectedAddonObjects(tierKey, tier);
                const addonsTotal = selectedAddonList.reduce(
                  (sum, a) => sum + a.price,
                  0
                );
                const effectiveTier = buildCartTier(tierKey, tier);
                const qty = getItemQuantity(activeSub.id, effectiveTier.name);
                const itemId = `${activeSub.id}-${effectiveTier.name}`;
                const displayQty = qty > 0 ? qty : 1;
                const bundleInfo = getBundleSavings(
                  tier.price,
                  tier.bundlePricing,
                  displayQty
                );
                const dynamicTip = getBundleTip(tier, displayQty);
                const displayedPrice =
                  qty > 0
                    ? getCartLineSubtotal(effectiveTier, qty)
                    : tier.price + addonsTotal;
                const maxQty = tier.maxQuantity || Infinity;
                const serviceRef = {
                  id: activeSub.id,
                  name: activeSub.name,
                  image: activeSub.image,
                };

                return (
                  <article
                    key={tier.name}
                    className="rounded-3xl bg-[#F8F7F1] p-6 ring-1 ring-[#202520]/8 transition-shadow hover:shadow-md"
                  >
                    <div className="flex flex-col justify-between gap-5 sm:flex-row">
                      <div className="flex-1">
                        {(tier.popular ||
                          (!hasFurnishingOptions &&
                            !hasExplicitPopular &&
                            i === 0)) && (
                          <span className="mb-2 inline-flex rounded-full bg-[#C7E86B] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#174C38]">
                            Bestseller
                          </span>
                        )}
                        <h3 className="text-lg font-bold text-[#202520]">
                          {tier.name}
                        </h3>

                        <div className="mt-1.5 flex items-center gap-2 text-xs text-[#777D77]">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#174C38]">
                            <Star className="h-3.5 w-3.5 fill-[#174C38] text-[#174C38]" />
                            4.8
                          </span>
                          <span>(1.2K reviews)</span>
                        </div>

                        <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                          <span className="text-2xl font-extrabold text-[#174C38]">
                            ₹{displayedPrice.toLocaleString('en-IN')}
                          </span>
                          {qty > 1 && bundleInfo.savings > 0 ? (
                            <>
                              <span className="text-sm text-[#777D77] line-through">
                                ₹
                                {(
                                  bundleInfo.regularTotal +
                                  addonsTotal * qty
                                ).toLocaleString('en-IN')}
                              </span>
                              <span className="rounded-full bg-[#C7E86B]/70 px-2 py-0.5 text-[11px] font-bold text-[#174C38]">
                                Save ₹{bundleInfo.savings.toLocaleString('en-IN')}
                              </span>
                            </>
                          ) : (
                            tier.originalPrice &&
                            tier.originalPrice > tier.price && (
                              <span className="text-sm text-[#777D77] line-through">
                                ₹{tier.originalPrice.toLocaleString('en-IN')}
                              </span>
                            )
                          )}
                          <span className="inline-flex items-center gap-1 text-xs text-[#777D77]">
                            <Clock className="h-3.5 w-3.5" />
                            {tier.duration || '60 mins'}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#4B524B]">
                          {tier.description}
                        </p>

                        {dynamicTip && (
                          <p className="mt-2.5 inline-flex items-start gap-1.5 rounded-xl bg-[#DCE9DD]/55 px-3 py-1.5 text-xs font-semibold text-[#174C38]">
                            <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#174C38]" />
                            <span>Tip: {dynamicTip}</span>
                          </p>
                        )}

                        {tier.scopeNote && (
                          <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-amber-800">
                            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                            <span>{tier.scopeNote}</span>
                          </p>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedTier(tier)}
                          className="mt-3 cursor-pointer text-xs font-semibold text-[#174C38] underline-offset-4 hover:underline"
                        >
                          View what&apos;s included
                        </button>
                      </div>

                      <div className="flex shrink-0 flex-row items-center gap-3 sm:w-32 sm:flex-col">
                        <div className="relative h-24 w-28 overflow-hidden rounded-2xl bg-[#DCE9DD] sm:h-28 sm:w-full">
                          <img
                            src={activeSub.image}
                            alt={tier.name}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => addToCart(serviceRef, effectiveTier)}
                            className="cursor-pointer rounded-full bg-[#174C38] px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#113A2A] sm:w-full"
                          >
                            Add
                          </button>
                        ) : (
                          <div className="inline-flex items-center justify-between gap-2 rounded-full bg-[#174C38] px-2 py-1.5 text-white sm:w-full">
                            <button
                              type="button"
                              onClick={() => {
                                if (qty > 1) {
                                  updateQuantity(itemId, qty - 1);
                                } else {
                                  removeFromCart(itemId);
                                }
                              }}
                              aria-label="Decrease quantity"
                              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="text-sm font-bold">{qty}</span>
                            <button
                              type="button"
                              disabled={qty >= maxQty}
                              onClick={() => addToCart(serviceRef, effectiveTier)}
                              aria-label="Increase quantity"
                              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {tier.addons?.length > 0 && (
                      <div className="mt-4 border-t border-[#202520]/10 pt-4">
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#777D77]">
                          Optional Add-ons
                        </p>
                        <div className="space-y-2">
                          {tier.addons.map((addon) => {
                            const checked = (tierAddons[tierKey] || []).includes(
                              addon.id
                            );
                            return (
                              <label
                                key={addon.id}
                                className={`flex cursor-pointer items-start gap-2.5 rounded-2xl border px-3.5 py-2.5 text-xs transition-colors ${
                                  checked
                                    ? 'border-[#174C38] bg-[#DCE9DD]/40'
                                    : 'border-[#202520]/10 bg-white hover:border-[#174C38]/40'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleAddon(tierKey, addon.id)}
                                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#174C38]"
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center justify-between gap-2 font-semibold text-[#202520]">
                                    <span>{addon.name}</span>
                                    <span className="text-[#174C38]">
                                      +₹{addon.price.toLocaleString('en-IN')}
                                    </span>
                                  </div>
                                  {addon.note && (
                                    <p className="mt-1 flex items-start gap-1 text-[11px] font-medium text-amber-800">
                                      <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-600" />
                                      <span>{addon.note}</span>
                                    </p>
                                  )}
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5 lg:col-span-3">
            {/* Direct Booking Banner */}
            <div className="rounded-3xl bg-[#174C38] p-6 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#C7E86B] text-[#174C38]">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold">Instant Online Booking</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#DCE9DD]">
                Book directly for Pune or Bangalore with transparent pricing and
                instant slot selection.
              </p>
              <Link
                href="/pune#booking"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#C7E86B] px-4 py-2 text-xs font-bold text-[#174C38]"
              >
                Book Now
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Trust Card */}
            <div className="rounded-3xl bg-[#F8F7F1] p-6 ring-1 ring-[#202520]/8">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#174C38]" />
                <h4 className="text-base font-bold text-[#202520]">
                  XeroDirt Promise
                </h4>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B524B]">
                {[
                  'Trained & Verified Professionals',
                  'Household-Safe Products',
                  'Superior Stain Removal',
                  'Satisfaction Guarantee*',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-[#174C38]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop Cart Summary */}
            {cartItemCount > 0 && (
              <div className="hidden rounded-3xl bg-white p-6 shadow-md ring-1 ring-[#174C38]/20 lg:block">
                <div className="flex items-center justify-between">
                  <h4 className="flex items-center gap-2 text-base font-bold text-[#202520]">
                    <ShoppingBag className="h-4 w-4 text-[#174C38]" />
                    Your Cart
                  </h4>
                  <span className="rounded-full bg-[#DCE9DD] px-2.5 py-0.5 text-xs font-bold text-[#174C38]">
                    {cartItemCount}
                  </span>
                </div>
                <div className="mt-4 space-y-2.5 text-sm">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-[#4B524B]">
                        {item.tier.name} × {item.quantity}
                      </span>
                      <span className="font-semibold text-[#202520]">
                        ₹
                        {getCartLineSubtotal(
                          item.tier,
                          item.quantity
                        ).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#202520]/10 pt-4">
                  <span className="text-lg font-extrabold text-[#174C38]">
                    ₹{cartTotal}
                  </span>
                  <Link
                    href="/pune#booking"
                    className="rounded-full bg-[#174C38] px-5 py-2 text-xs font-semibold text-white hover:bg-[#113A2A]"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Detail Modal */}
      {selectedTier && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202520]/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedTier(null)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedTier(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F8F7F1] text-[#202520] hover:bg-[#DCE9DD]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block rounded-full bg-[#DCE9DD] px-3 py-1 text-xs font-semibold text-[#174C38]">
              Package Details
            </span>
            <h3 className="mt-3 pr-8 text-2xl font-extrabold text-[#202520]">
              {selectedTier.name}
            </h3>
            {selectedTier.subdescription && (
              <p className="mt-1 text-sm text-[#777D77]">
                {selectedTier.subdescription}
                {selectedTier.duration ? ` • ${selectedTier.duration}` : ''}
              </p>
            )}

            <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
              <span className="text-2xl font-extrabold text-[#174C38]">
                ₹{selectedTier.price.toLocaleString('en-IN')}
              </span>
              {selectedTier.originalPrice &&
                selectedTier.originalPrice > selectedTier.price && (
                  <span className="text-sm text-[#777D77] line-through">
                    ₹{selectedTier.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
            </div>

            {(() => {
              const selectedTierQty = getItemQuantity(
                activeSub.id,
                buildCartTier(
                  getTierKey(activeSub.id, selectedTier.name),
                  selectedTier
                ).name
              );
              const selectedTierTip = getBundleTip(
                selectedTier,
                selectedTierQty > 0 ? selectedTierQty : 1
              );
              return selectedTierTip ? (
                <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-[#DCE9DD]/55 px-3.5 py-2 text-xs font-semibold text-[#174C38]">
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#174C38]" />
                  <span>Tip: {selectedTierTip}</span>
                </p>
              ) : null;
            })()}

            {selectedTier.scopeNote && (
              <p className="mt-2.5 flex items-start gap-1.5 rounded-xl bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-800 ring-1 ring-amber-200/70">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                <span>{selectedTier.scopeNote}</span>
              </p>
            )}

            {selectedTier.addons?.length > 0 && (
              <div className="mt-5 rounded-2xl bg-white p-5 ring-1 ring-[#202520]/10">
                <h4 className="text-sm font-bold text-[#202520]">
                  Optional Add-ons
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#4B524B]">
                  {selectedTier.addons.map((addon) => (
                    <li key={addon.id}>
                      <div className="flex items-center justify-between gap-2 font-medium text-[#202520]">
                        <span>{addon.name}</span>
                        <span className="shrink-0 font-semibold text-[#174C38]">
                          +₹{addon.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      {addon.note && (
                        <p className="mt-0.5 flex items-start gap-1 text-xs font-medium text-amber-800">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                          <span>{addon.note}</span>
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 rounded-2xl bg-[#F8F7F1] p-5">
              <h4 className="text-sm font-bold text-[#174C38]">
                What&apos;s Included
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#202520]">
                {selectedTier.details?.pros?.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#174C38]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedTier.details?.cons?.length > 0 && (
              <div className="mt-4 rounded-2xl bg-red-50/70 p-5">
                <h4 className="text-sm font-bold text-red-700">Not Included</h4>
                <ul className="mt-3 space-y-2 text-sm text-[#4B524B]">
                  {selectedTier.details.cons.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Floating Cart */}
      {cartItemCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#202520]/10 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#777D77]">
                {cartItemCount} {cartItemCount === 1 ? 'Item' : 'Items'} in cart
              </p>
              <p className="text-base font-extrabold text-[#174C38]">
                ₹{cartTotal}
              </p>
            </div>
            <Link
              href="/pune#booking"
              className="rounded-full bg-[#174C38] px-6 py-2.5 text-sm font-semibold text-white"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
