import { useEffect, useState } from 'react'
import { ADD_ONS, formatPrice } from '../data/menu.js'
import { Icon } from './Icons.jsx'

export default function DishModal({ dish, isFavorite, onToggleFavorite, onClose, onAdd }) {
  const [quantity, setQuantity] = useState(1)
  const [selectedAddOns, setSelectedAddOns] = useState([])

  useEffect(() => {
    setQuantity(1)
    setSelectedAddOns([])
  }, [dish?.id])

  useEffect(() => {
    if (!dish) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [dish, onClose])

  if (!dish) return null

  const toggleAddOn = (id) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const addOnTotal = ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).reduce(
    (sum, a) => sum + a.price,
    0,
  )
  const total = (dish.price + addOnTotal) * quantity

  return (
    <div className="overlay" onMouseDown={onClose} role="presentation">
      <div
        className="dish-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dish-modal-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close dish details">
          <Icon name="close" size={20} />
        </button>

        <div className={`dish-modal-art tone-${dish.tone}`}>
          <span className="dish-art-pattern" aria-hidden="true" />
          <span className="dish-emoji dish-emoji-lg" aria-hidden="true">
            {dish.emoji}
          </span>
          {dish.badge && <span className="dish-badge">{dish.badge}</span>}
          <button
            type="button"
            className={`fav-btn ${isFavorite ? 'is-fav' : ''}`}
            onClick={() => onToggleFavorite(dish.id)}
            aria-label="Toggle favourite"
          >
            <Icon name="heart" size={18} filled={isFavorite} />
          </button>
        </div>

        <div className="dish-modal-body">
          <div className="dish-meta-row">
            <span className={`diet-mark ${dish.veg ? 'veg' : 'nonveg'}`}>
              <span className="diet-dot" />
            </span>
            <span className="dish-rating">
              <Icon name="star" size={14} filled /> {dish.rating.toFixed(1)}
            </span>
            <span className="dish-prep">
              <Icon name="clock" size={14} /> {dish.prepTime}
            </span>
            {dish.spice > 0 && (
              <span className="dish-spice">
                <Icon name="flame" size={14} /> Spice {dish.spice}/3
              </span>
            )}
          </div>

          <h2 id="dish-modal-title">{dish.name}</h2>
          <p className="dish-modal-desc">{dish.description}</p>

          {dish.allergens.length > 0 && (
            <p className="allergen-note">Contains: {dish.allergens.join(', ')}</p>
          )}

          <div className="addons-block">
            <h3>Make it yours <span>Optional</span></h3>
            <div className="addons-list">
              {ADD_ONS.map((addon) => {
                const checked = selectedAddOns.includes(addon.id)
                return (
                  <label key={addon.id} className={`addon-row ${checked ? 'is-selected' : ''}`}>
                    <input type="checkbox" checked={checked} onChange={() => toggleAddOn(addon.id)} />
                    <span className="addon-check">
                      <Icon name="check" size={13} />
                    </span>
                    <span className="addon-name">{addon.name}</span>
                    <span className="addon-price">+{formatPrice(addon.price)}</span>
                  </label>
                )
              })}
            </div>
          </div>

          <div className="dish-modal-footer">
            <div className="qty-control">
              <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Icon name="minus" size={16} />
              </button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((q) => Math.min(20, q + 1))} aria-label="Increase quantity">
                <Icon name="plus" size={16} />
              </button>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-add-dish"
              onClick={() => onAdd(dish, quantity, selectedAddOns)}
            >
              Add to Cart · {formatPrice(total)}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
