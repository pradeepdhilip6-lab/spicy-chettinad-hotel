import { useEffect, useState } from 'react'
import { formatPrice } from '../data/menu.js'
import {
  FREE_DELIVERY_ABOVE,
  PROMO_CODE,
  getCartTotals,
  getAddOnNames,
  itemUnitPrice,
} from '../utils/pricing.js'
import { Icon } from './Icons.jsx'

export default function CartDrawer({
  open,
  cart,
  orderMode,
  promoApplied,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onRemovePromo,
  onCheckout,
}) {
  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState('')

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const totals = getCartTotals(cart, orderMode, promoApplied)
  const modeLabel = { delivery: 'Delivery', takeaway: 'Takeaway', dinein: 'Dine-in' }[orderMode]

  const handlePromo = (e) => {
    e.preventDefault()
    if (promoInput.trim().toUpperCase() === PROMO_CODE) {
      onApplyPromo(true)
      setPromoError('')
      setPromoInput('')
    } else {
      setPromoError(`Invalid code. Try ${PROMO_CODE}.`)
    }
  }

  return (
    <div className="overlay overlay-drawer" onMouseDown={onClose} role="presentation">
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your order"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <div>
            <span className="section-kicker">Your Order</span>
            <h2>
              {modeLabel} <span className="drawer-count">({totals.itemCount})</span>
            </h2>
          </div>
          <button type="button" className="modal-close modal-close-inline" onClick={onClose} aria-label="Close cart">
            <Icon name="close" size={20} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="drawer-empty">
            <span className="empty-emoji">🛒</span>
            <h3>Your cart is waiting</h3>
            <p>Good food is just a few taps away. Add something from the Grand Menu.</p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Browse the Menu
            </button>
          </div>
        ) : (
          <>
            {orderMode === 'delivery' && (
              <div className="delivery-progress">
                {totals.amountToFreeDelivery > 0 ? (
                  <p>
                    Add <strong>{formatPrice(totals.amountToFreeDelivery)}</strong> more for free delivery
                  </p>
                ) : (
                  <p>
                    <Icon name="check" size={15} /> You&apos;ve unlocked <strong>free delivery</strong>!
                  </p>
                )}
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(100, (totals.subtotal / FREE_DELIVERY_ABOVE) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            <div className="cart-items">
              {cart.map((item) => {
                const addOnNames = getAddOnNames(item.addOnIds)
                return (
                  <div className="cart-item" key={item.key}>
                    <div className={`cart-item-art tone-${item.tone}`} aria-hidden="true">
                      <span>{item.emoji}</span>
                    </div>
                    <div className="cart-item-info">
                      <div className="cart-item-top">
                        <h3>{item.name}</h3>
                        <button
                          type="button"
                          className="icon-btn remove-btn"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Icon name="trash" size={16} />
                        </button>
                      </div>
                      {addOnNames.length > 0 && (
                        <small className="cart-addons">+ {addOnNames.join(', ')}</small>
                      )}
                      <div className="cart-item-bottom">
                        <div className="qty-control qty-control-compact">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            <Icon name="minus" size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            <Icon name="plus" size={14} />
                          </button>
                        </div>
                        <strong>{formatPrice(itemUnitPrice(item) * item.quantity)}</strong>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="promo-block">
              {promoApplied ? (
                <div className="promo-applied">
                  <Icon name="tag" size={16} />
                  <span>
                    <strong>{PROMO_CODE}</strong> applied — 10% off
                  </span>
                  <button type="button" onClick={onRemovePromo}>
                    Remove
                  </button>
                </div>
              ) : (
                <form className="promo-form" onSubmit={handlePromo}>
                  <input
                    type="text"
                    placeholder="Have a promo code?"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value)
                      setPromoError('')
                    }}
                    aria-label="Promo code"
                  />
                  <button type="submit" className="btn btn-secondary">
                    Apply
                  </button>
                </form>
              )}
              {promoError && <small className="promo-error">{promoError}</small>}
            </div>

            <div className="drawer-footer">
              <div className="bill-row">
                <span>Subtotal</span>
                <span>{formatPrice(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="bill-row bill-discount">
                  <span>Promo discount</span>
                  <span>−{formatPrice(totals.discount)}</span>
                </div>
              )}
              <div className="bill-row">
                <span>{modeLabel} fee</span>
                <span>{totals.deliveryFee ? formatPrice(totals.deliveryFee) : 'Free'}</span>
              </div>
              <div className="bill-row">
                <span>GST (5%)</span>
                <span>{formatPrice(totals.gst)}</span>
              </div>
              <div className="bill-row bill-total">
                <span>Total</span>
                <strong>{formatPrice(totals.total)}</strong>
              </div>
              <button type="button" className="btn btn-primary btn-block" onClick={onCheckout}>
                Continue to Checkout <Icon name="arrowRight" size={18} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
