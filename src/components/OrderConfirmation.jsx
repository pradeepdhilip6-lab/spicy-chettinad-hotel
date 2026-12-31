import { useEffect } from 'react'
import { formatPrice } from '../data/menu.js'
import { Icon } from './Icons.jsx'

const PAYMENT_LABELS = {
  gpay: 'Google Pay',
  phonepe: 'PhonePe',
  paytm: 'Paytm',
  bhim: 'BHIM / UPI',
  card: 'Card',
  cod: 'Cash on Delivery',
}

export default function OrderConfirmation({ order, onClose }) {
  useEffect(() => {
    if (!order) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [order, onClose])

  if (!order) return null

  const eta = order.orderMode === 'delivery' ? '25–35 min' : '15–20 min'
  const modeLabel = { delivery: 'Delivery', takeaway: 'Takeaway', dinein: 'Dine-in' }[order.orderMode]

  return (
    <div className="overlay" onMouseDown={onClose} role="presentation">
      <div
        className="confirmation-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close confirmation">
          <Icon name="close" size={20} />
        </button>

        <div className="confirmation-icon">
          <Icon name="check" size={34} />
        </div>
        <span className="section-kicker">Order Confirmed</span>
        <h2 id="confirmation-title">Thank you, {order.customer.split(' ')[0]}!</h2>
        <p className="confirmation-sub">
          Your Spicy Chettinad Hotel feast is being prepared fresh. We&apos;ll keep you posted on every step.
        </p>

        <div className="confirmation-ticket">
          <div className="ticket-top">
            <div>
              <small>Order ID</small>
              <strong>{order.id}</strong>
            </div>
            <div>
              <small>Estimated time</small>
              <strong>{eta}</strong>
            </div>
          </div>
          <div className="ticket-meta">
            <span>
              <Icon name="bike" size={15} /> {modeLabel}
            </span>
            <span>
              <Icon name="receipt" size={15} /> {PAYMENT_LABELS[order.payment]}
            </span>
          </div>
          {order.address && (
            <p className="ticket-address">
              <Icon name="mapPin" size={15} /> {order.address}
            </p>
          )}
          {order.table && (
            <p className="ticket-address">
              <Icon name="utensils" size={15} /> {order.table}
            </p>
          )}
          <ul className="ticket-items">
            {order.items.map((item) => (
              <li key={item.key}>
                <span>
                  {item.quantity} × {item.name}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="ticket-total">
            <span>Total paid / payable</span>
            <strong>{formatPrice(order.totals.total)}</strong>
          </div>
        </div>

        <button type="button" className="btn btn-primary btn-block" onClick={onClose}>
          Back to Spicy Chettinad Hotel
        </button>
      </div>
    </div>
  )
}
