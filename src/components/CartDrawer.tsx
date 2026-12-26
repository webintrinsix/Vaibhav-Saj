'use client';

import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, Truck, X } from './Icons';
import { BRAND_CONFIG, formatINR, Product } from '../data/storeData';
import { SafeImage } from './Ornaments';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

/**
 * Slide-in Mini-Cart Drawer featuring:
 * - Free shipping progress bar toward ₹2,500
 * - Automatic Wedding Season promo ("Buy Any 3, Get Extra 10% OFF")
 * - Quantity steppers & item removal
 * - Clean COD / Order Confirmation verification step
 */
export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMode, setPaymentMode] = useState<'COD' | 'UPI'>('COD');
  const [orderRef, setOrderRef] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const rawSubtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const qualifiesForBundle = totalCount >= BRAND_CONFIG.bundlePromoMinQty;
  const bundleDiscount = qualifiesForBundle
    ? Math.round(rawSubtotal * BRAND_CONFIG.bundlePromoDiscountRate)
    : 0;
  const netSubtotal = rawSubtotal - bundleDiscount;

  const freeShippingRemaining = Math.max(BRAND_CONFIG.freeShippingThreshold - netSubtotal, 0);
  const shippingProgress = Math.min(
    (netSubtotal / BRAND_CONFIG.freeShippingThreshold) * 100,
    100
  );
  const shippingFee = netSubtotal === 0 || freeShippingRemaining === 0 ? 0 : 120;
  const grandTotal = netSubtotal + shippingFee;

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `VS-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(id);
    setConfirmedTotal(grandTotal);
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 transition-opacity duration-400 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#290000]/55 backdrop-blur-[2px]"
        onClick={handleClose}
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className={`absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#F8F7F4] border-l border-[#B98423]/35 rounded-l-xl shadow-2xl flex flex-col overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#550000] text-[#F8F7F4] border-b border-[#DFB458]/30">
          <div>
            <h2 className="font-serif-display text-2xl font-normal tracking-wide">
              {step === 'bag'
                ? 'Your Saj Bag'
                : step === 'checkout'
                ? 'Order Verification'
                : 'Order Confirmed'}
            </h2>
            <p className="text-xs text-[#DFB458] tracking-wider">
              {step === 'bag'
                ? `${totalCount} ${totalCount === 1 ? 'ornament' : 'ornaments'} selected`
                : step === 'checkout'
                ? 'Cash on Delivery & UPI Available'
                : `Reference ${orderRef}`}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-11 h-11 flex items-center justify-center text-[#DFB458] hover:text-[#F8F7F4] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Free Shipping Progress Bar (visible in bag view) */}
        {step === 'bag' && (
          <div className="px-6 py-3.5 bg-[#F0EFEA] border-b border-[#B98423]/25">
            <div className="flex items-center gap-2 text-xs text-[#550000]">
              <Truck className="w-4 h-4 text-[#B98423] shrink-0" strokeWidth={1.5} />
              {freeShippingRemaining === 0 && netSubtotal > 0 ? (
                <span>You have unlocked complimentary insured shipping across India.</span>
              ) : (
                <span>
                  Add <strong className="tabular-price">{formatINR(freeShippingRemaining)}</strong>{' '}
                  more for complimentary shipping above ₹2,500
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full bg-[#B98423]/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#550000] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>

            {totalCount > 0 && !qualifiesForBundle && (
              <p className="mt-2 text-[11px] text-[#635558]">
                Wedding Season Offer: Add {BRAND_CONFIG.bundlePromoMinQty - totalCount} more{' '}
                {BRAND_CONFIG.bundlePromoMinQty - totalCount === 1 ? 'piece' : 'pieces'} to receive
                an extra 10% OFF.
              </p>
            )}
            {qualifiesForBundle && (
              <p className="mt-2 text-[11px] font-medium text-[#750D0D]">
                Wedding Season Offer applied — Extra 10% OFF unlocked!
              </p>
            )}
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#550000]/10 border border-[#B98423]/40 flex items-center justify-center text-[#550000]">
                <CheckCircle2 className="w-7 h-7 text-[#B98423]" strokeWidth={1.5} />
              </div>
              <p className="font-marathi text-base text-[#750D0D]">धन्यवाद!</p>
              <h3 className="font-serif-display text-3xl text-[#550000]">
                Order {orderRef} Confirmed
              </h3>
              <p className="text-sm text-[#635558] leading-relaxed max-w-xs mx-auto">
                Preparing your keepsake box for shipment. Total payable ({paymentMode}):{' '}
                <strong className="text-[#550000] tabular-price">{formatINR(confirmedTotal)}</strong>.
              </p>
              <p className="text-xs text-[#635558]/80">
                (Demo storefront checkout — connect Shopify or your order API to process live orders.)
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-4 inline-flex items-center justify-center rounded-md bg-[#550000] text-[#F8F7F4] border border-[#DFB458]/60 px-7 py-3 text-xs uppercase tracking-[0.2em] min-h-[44px] cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="vaibhai-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <p className="text-xs text-[#635558] leading-relaxed">
                Enter your delivery details below to verify your order. Pay conveniently via Cash
                on Delivery or UPI.
              </p>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#550000] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Sayali Deshmukh"
                  className="w-full min-h-[44px] px-3.5 rounded-md bg-[#FCFBFA] border border-[#B98423]/40 text-sm text-[#241A1C]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#550000] mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full min-h-[44px] px-3.5 rounded-md bg-[#FCFBFA] border border-[#B98423]/40 text-sm text-[#241A1C]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#550000] mb-1.5">
                  Delivery Address
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Flat, Street, Landmark, City"
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBFA] border border-[#B98423]/40 text-sm text-[#241A1C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#550000] mb-1.5">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="411004"
                    className="w-full min-h-[44px] px-3.5 rounded-md bg-[#FCFBFA] border border-[#B98423]/40 text-sm text-[#241A1C]"
                  />
                </div>

                <div>
                  <span className="block text-xs uppercase tracking-[0.14em] text-[#550000] mb-1.5">
                    Payment Method
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['COD', 'UPI'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setPaymentMode(mode)}
                        className={`min-h-[44px] rounded-md text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                          paymentMode === mode
                            ? 'bg-[#550000] text-[#F8F7F4] border-[#550000]'
                            : 'bg-[#FCFBFA] text-[#550000] border-[#B98423]/40'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('bag')}
                className="text-xs text-[#635558] underline underline-offset-4 hover:text-[#550000] cursor-pointer"
              >
                ← Return to bag items
              </button>
            </form>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14">
              <div className="w-16 h-16 rounded-full border border-[#B98423]/35 flex items-center justify-center text-[#B98423] mb-4">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.3} />
              </div>
              <p className="font-marathi text-sm text-[#635558]">तुमची पिशवी रिकामी आहे</p>
              <h3 className="mt-1 font-serif-display text-2xl text-[#550000]">
                Your bag is awaiting an heirloom
              </h3>
              <p className="mt-2 text-xs text-[#635558] max-w-xs leading-relaxed">
                Explore our gold-plated Suvarna Sangraha and silver-plated Rajat Sangraha pieces.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 rounded-md bg-[#550000] text-[#F8F7F4] border border-[#DFB458]/60 px-7 py-3 text-xs uppercase tracking-[0.2em] min-h-[44px] cursor-pointer"
              >
                Explore Ornaments
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#B98423]/20">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="py-4 flex gap-4">
                  <div className="w-20 h-24 shrink-0 overflow-hidden rounded-md border border-[#B98423]/30 bg-[#F0EFEA]">
                    <SafeImage
                      imageKey={product.primaryImageKey}
                      width={120}
                      height={150}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <p className="font-marathi text-[11px] text-[#635558]">
                        {product.marathiName}
                      </p>
                      <h3 className="font-serif-display text-base text-[#550000] leading-snug truncate">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#241A1C] tabular-price">
                        {formatINR(product.price)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-[#B98423]/40 bg-[#FCFBFA] overflow-hidden">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#550000] hover:bg-[#F0EFEA] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" strokeWidth={1.6} />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-price">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#550000] hover:bg-[#F0EFEA] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" strokeWidth={1.6} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="p-2 text-[#635558] hover:text-[#750D0D] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Sticky Footer Totals & Checkout Action */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="p-6 bg-[#FCFBFA] border-t border-[#B98423]/30 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#635558]">
              <span>Subtotal</span>
              <span className="tabular-price">{formatINR(rawSubtotal)}</span>
            </div>

            {bundleDiscount > 0 && (
              <div className="flex items-center justify-between text-xs text-[#750D0D]">
                <span>Wedding Season (Buy 3 · 10% OFF)</span>
                <span className="tabular-price">−{formatINR(bundleDiscount)}</span>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-[#635558]">
              <span>Shipping</span>
              <span className="tabular-price">
                {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
              </span>
            </div>

            <div className="pt-2.5 border-t border-[#B98423]/25 flex items-baseline justify-between">
              <span className="font-serif-display text-lg text-[#550000]">Total Payable</span>
              <span className="text-lg font-medium text-[#550000] tabular-price">
                {formatINR(grandTotal)}
              </span>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="btn-royal-sweep mt-3 w-full min-h-[48px] rounded-md bg-[#550000] hover:bg-[#750D0D] text-[#F8F7F4] border border-[#DFB458]/65 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="vaibhai-checkout-form"
                className="btn-royal-sweep mt-3 w-full min-h-[48px] rounded-md bg-[#750D0D] hover:bg-[#550000] text-[#F8F7F4] border border-[#DFB458]/70 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
              >
                Confirm {paymentMode} Order · {formatINR(grandTotal)}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
