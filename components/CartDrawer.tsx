'use client';

import { Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react';
import { ProductItem } from '@/lib/store-data';

export type CartEntry = {
  key: string;
  product: ProductItem;
  quantity: number;
  variant?: string;
};

type CartDrawerProps = {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onCheckout: () => void;
  checkoutDone: boolean;
};

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
  checkoutDone,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()} aria-label="Shopping cart">
        <div className="cart-drawer-header">
          <div>
            <h3>Your Cart</h3>
            <p>{totalCount} {totalCount === 1 ? 'item' : 'items'} · Free delivery included</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-drawer-empty">
            <ShoppingCart size={42} strokeWidth={1.5} />
            <h4>Your cart is empty</h4>
            <p>Browse our featured tech or collections and add items to your cart.</p>
            <button type="button" className="btn-primary" onClick={onClose}>
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-drawer-items">
              {items.map((entry) => (
                <div key={entry.key} className="cart-item">
                  <img src={entry.product.image} alt={entry.product.title} />
                  <div className="cart-item-info">
                    <strong>{entry.product.title}</strong>
                    {entry.variant && <span className="cart-item-variant">{entry.variant}</span>}
                    <div className="cart-item-controls">
                      <div className="qty-stepper qty-stepper-sm">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span>{entry.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="cart-item-price">
                        £{(entry.product.price * entry.quantity).toFixed(2)}
                      </span>
                      <button
                        type="button"
                        className="cart-item-remove"
                        onClick={() => onRemove(entry.key)}
                        aria-label={`Remove ${entry.product.title}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-drawer-footer">
              <div className="cart-subtotal-row">
                <span>Subtotal</span>
                <strong>£{subtotal.toFixed(2)}</strong>
              </div>
              <p className="cart-tax-note">Demo checkout — taxes and free shipping included.</p>
              {checkoutDone ? (
                <div className="cart-demo-success">
                  Order preview confirmed! Thank you for shopping with webkyro.
                </div>
              ) : (
                <button type="button" className="btn-primary btn-full" onClick={onCheckout}>
                  Checkout securely
                </button>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
