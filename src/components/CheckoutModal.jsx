import { useEffect, useState } from 'react'
import { formatPrice } from '../data/menu.js'
import { getCartTotals } from '../utils/pricing.js'
import { Icon } from './Icons.jsx'

const PAYMENTS = [
  { id: 'gpay', label: 'Google Pay', badge: 'G', style: 'gpay', kind: 'upi', sub: 'UPI' },
  { id: 'phonepe', label: 'PhonePe', badge: 'पे', style: 'phonepe', kind: 'upi', sub: 'UPI' },
  { id: 'paytm', label: 'Paytm', badge: 'P', style: 'paytm', kind: 'upi', sub: 'UPI' },
  { id: 'bhim', label: 'BHIM / Other UPI', badge: 'U', style: 'bhim', kind: 'upi', sub: 'Any UPI app' },
  { id: 'card', label: 'Credit / Debit Card', badge: '💳', style: 'card', kind: 'card', sub: 'Visa, Mastercard, RuPay' },
  { id: 'cod', label: 'Cash on Delivery', badge: '💵', style: 'cod', kind: 'cod', sub: 'Pay at the door' },
]

export default function CheckoutModal({
  open,
  cart,
  orderMode,
  promoApplied,
  onClose,
  onBack,
  onPlaceOrder,
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    table: '',
    notes: '',
    payment: 'gpay',
    upiId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  })
  const [errors, setErrors] = useState({})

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
  const selectedPayment = PAYMENTS.find((p) => p.id === form.payment) || PAYMENTS[0]
  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your name.'
    if (!/^[0-9+\-\s]{10,15}$/.test(form.phone.trim())) nextErrors.phone = 'Enter a valid phone number.'
    if (orderMode === 'delivery' && form.address.trim().length < 8)
      nextErrors.address = 'Please enter your full delivery address.'
    if (orderMode === 'dinein' && !form.table.trim())
      nextErrors.table = 'Please enter your table number.'
    if (form.upiId.trim() && !/^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(form.upiId.trim()))
      nextErrors.upiId = 'Enter a valid UPI ID, e.g. name@okhdfcbank.'
    if (selectedPayment.kind === 'card') {
      if (form.cardNumber.replace(/\s/g, '').length < 15)
        nextErrors.cardNumber = 'Enter a valid card number.'
      if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry.trim()))
        nextErrors.cardExpiry = 'Use MM/YY format.'
      if (!/^\d{3,4}$/.test(form.cardCvv.trim())) nextErrors.cardCvv = 'Enter 3 or 4 digits.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onPlaceOrder({
      id: `SCH-${Math.floor(100000 + Math.random() * 900000)}`,
      customer: form.name.trim(),
      phone: form.phone.trim(),
      address: orderMode === 'delivery' ? form.address.trim() : '',
      table: orderMode === 'dinein' ? form.table.trim() : '',
      notes: form.notes.trim(),
      payment: form.payment,
      orderMode,
      items: cart.map((item) => ({ ...item })),
      totals,
      placedAt: new Date().toISOString(),
    })
  }

  return (
    <div className="overlay" onMouseDown={onClose} role="presentation">
      <div
        className="checkout-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close checkout">
          <Icon name="close" size={20} />
        </button>

        <div className="checkout-head">
          <button type="button" className="text-back" onClick={onBack}>
            <Icon name="arrowLeft" size={16} /> Back to cart
          </button>
          <span className="section-kicker">Almost there</span>
          <h2 id="checkout-title">Complete your {modeLabel.toLowerCase()} order</h2>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label className="field">
              <span>Your name *</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="e.g. Karthik Raman"
                autoComplete="name"
              />
              {errors.name && <small className="field-error">{errors.name}</small>}
            </label>

            <label className="field">
              <span>Phone number *</span>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                placeholder="e.g. 98765 43210"
                autoComplete="tel"
              />
              {errors.phone && <small className="field-error">{errors.phone}</small>}
            </label>

            {orderMode === 'delivery' && (
              <label className="field field-full">
                <span>Delivery address *</span>
                <textarea
                  rows={3}
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  placeholder="House / flat no., street, landmark, city"
                  autoComplete="street-address"
                />
                {errors.address && <small className="field-error">{errors.address}</small>}
              </label>
            )}

            {orderMode === 'dinein' && (
              <label className="field field-full">
                <span>Table number *</span>
                <input
                  type="text"
                  value={form.table}
                  onChange={(e) => update('table', e.target.value)}
                  placeholder="e.g. Table 12"
                />
                {errors.table && <small className="field-error">{errors.table}</small>}
              </label>
            )}

            <label className="field field-full">
              <span>Special instructions <small>(optional)</small></span>
              <input
                type="text"
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
                placeholder="Less spicy, no onions, call on arrival..."
              />
            </label>
          </div>

          <fieldset className="payment-block">
            <legend>Payment method</legend>
            <div className="payment-options">
              {PAYMENTS.map((method) => (
                <label
                  key={method.id}
                  className={`payment-option pay-${method.style} ${form.payment === method.id ? 'is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={form.payment === method.id}
                    onChange={() => update('payment', method.id)}
                  />
                  <span className="pay-badge" aria-hidden="true">{method.badge}</span>
                  <span className="pay-text">
                    <strong>{method.label}</strong>
                    <small>{method.sub}</small>
                  </span>
                  <span className="pay-radio" aria-hidden="true" />
                </label>
              ))}
            </div>

            {selectedPayment.kind === 'upi' && (
              <div className="pay-detail">
                <p className="pay-hint">
                  Pay securely with <strong>{selectedPayment.label}</strong> — open the app to approve
                  the request.
                </p>
                <label className="field">
                  <span>UPI ID <small>(optional)</small></span>
                  <input
                    type="text"
                    value={form.upiId}
                    onChange={(e) => update('upiId', e.target.value)}
                    placeholder="yourname@okhdfcbank"
                  />
                  {errors.upiId && <small className="field-error">{errors.upiId}</small>}
                </label>
              </div>
            )}

            {selectedPayment.kind === 'card' && (
              <div className="pay-detail">
                <div className="form-grid">
                  <label className="field field-full">
                    <span>Card number *</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={form.cardNumber}
                      onChange={(e) => update('cardNumber', e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                    {errors.cardNumber && <small className="field-error">{errors.cardNumber}</small>}
                  </label>
                  <label className="field">
                    <span>Expiry *</span>
                    <input
                      type="text"
                      value={form.cardExpiry}
                      onChange={(e) => update('cardExpiry', e.target.value)}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                    {errors.cardExpiry && <small className="field-error">{errors.cardExpiry}</small>}
                  </label>
                  <label className="field">
                    <span>CVV *</span>
                    <input
                      type="password"
                      inputMode="numeric"
                      value={form.cardCvv}
                      onChange={(e) => update('cardCvv', e.target.value)}
                      placeholder="•••"
                      maxLength={4}
                    />
                    {errors.cardCvv && <small className="field-error">{errors.cardCvv}</small>}
                  </label>
                </div>
              </div>
            )}

            {selectedPayment.kind === 'cod' && (
              <p className="pay-hint pay-detail">
                Pay in cash when your {modeLabel.toLowerCase()} order arrives.
              </p>
            )}

            <p className="pay-disclaimer">Demo checkout — no real payment is processed.</p>
          </fieldset>

          <div className="checkout-summary">
            <div className="bill-row">
              <span>Items ({totals.itemCount})</span>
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
              <span>Amount payable</span>
              <strong>{formatPrice(totals.total)}</strong>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-checkout">
            Place Order · {formatPrice(totals.total)}
          </button>
        </form>
      </div>
    </div>
  )
}
