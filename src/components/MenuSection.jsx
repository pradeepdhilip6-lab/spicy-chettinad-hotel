import { useMemo, useState } from 'react'
import { CATEGORIES, MENU, formatPrice } from '../data/menu.js'
import { Icon } from './Icons.jsx'

function DishCard({ dish, qty, isFavorite, onToggleFavorite, onOpen, onQuickAdd }) {
  return (
    <article className="dish-card">
      <div className={`dish-art tone-${dish.tone}`} onClick={() => onOpen(dish)} role="button" tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onOpen(dish)
          }
        }}
        aria-label={`View details for ${dish.name}`}
      >
        <span className="dish-art-pattern" aria-hidden="true" />
        <span className="dish-emoji" aria-hidden="true">
          {dish.emoji}
        </span>
        {dish.badge && <span className="dish-badge">{dish.badge}</span>}
        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'is-fav' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            onToggleFavorite(dish.id)
          }}
          aria-label={isFavorite ? `Remove ${dish.name} from favourites` : `Save ${dish.name} to favourites`}
          aria-pressed={isFavorite}
        >
          <Icon name="heart" size={17} filled={isFavorite} />
        </button>
        <span className="dish-prep">
          <Icon name="clock" size={13} /> {dish.prepTime}
        </span>
      </div>

      <div className="dish-body">
        <div className="dish-meta-row">
          <span className={`diet-mark ${dish.veg ? 'veg' : 'nonveg'}`} title={dish.veg ? 'Vegetarian' : 'Non-vegetarian'}>
            <span className="diet-dot" />
          </span>
          <span className="dish-rating">
            <Icon name="star" size={13} filled /> {dish.rating.toFixed(1)}
          </span>
          {dish.spice > 0 && (
            <span className="dish-spice" title={`Spice level ${dish.spice} of 3`}>
              <Icon name="flame" size={13} />
              {dish.spice}
            </span>
          )}
        </div>

        <h3 onClick={() => onOpen(dish)}>{dish.name}</h3>
        <p className="dish-desc">{dish.description}</p>

        <div className="dish-footer">
          <strong className="dish-price">{formatPrice(dish.price)}</strong>
          {qty > 0 ? (
            <div className="qty-control qty-control-compact">
              <button type="button" onClick={() => onQuickAdd(dish.id, -1)} aria-label={`Remove one ${dish.name}`}>
                <Icon name="minus" size={15} />
              </button>
              <span>{qty}</span>
              <button type="button" onClick={() => onQuickAdd(dish.id, 1)} aria-label={`Add one ${dish.name}`}>
                <Icon name="plus" size={15} />
              </button>
            </div>
          ) : (
            <button type="button" className="add-btn" onClick={() => onQuickAdd(dish.id, 1)}>
              <Icon name="plus" size={16} /> Add
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default function MenuSection({
  cart,
  favorites,
  onToggleFavorite,
  onOpenDish,
  onAddToCart,
}) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [dietFilter, setDietFilter] = useState('all')
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const cartQty = useMemo(() => {
    const map = {}
    cart.forEach((item) => {
      map[item.dishId] = (map[item.dishId] || 0) + item.quantity
    })
    return map
  }, [cart])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MENU.filter((dish) => {
      if (category !== 'All' && dish.category !== category) return false
      if (dietFilter === 'veg' && !dish.veg) return false
      if (dietFilter === 'nonveg' && dish.veg) return false
      if (onlyFavorites && !favorites.includes(dish.id)) return false
      if (q && !`${dish.name} ${dish.description} ${dish.category}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [category, query, dietFilter, onlyFavorites, favorites])

  return (
    <section className="menu-section" id="menu">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-kicker">The Grand Menu</span>
            <h2>Crafted for every craving</h2>
            <p>Explore our kitchen favourites, slow-cooked in small batches every single day.</p>
          </div>
          <div className="menu-count">
            <strong>{filtered.length}</strong>
            <span>dishes to explore</span>
          </div>
        </div>

        <div className="category-tabs" role="tablist" aria-label="Menu categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`category-tab ${category === cat ? 'is-active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="menu-toolbar">
          <label className="search-box">
            <Icon name="search" size={18} />
            <input
              type="search"
              placeholder="Search biryani, dosa, ghee roast..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search dishes"
            />
            {query && (
              <button type="button" className="clear-search" onClick={() => setQuery('')} aria-label="Clear search">
                <Icon name="close" size={15} />
              </button>
            )}
          </label>

          <div className="filter-pills" role="group" aria-label="Dietary filters">
            <button
              type="button"
              className={`filter-pill ${dietFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setDietFilter('all')}
            >
              All
            </button>
            <button
              type="button"
              className={`filter-pill ${dietFilter === 'veg' ? 'is-active' : ''}`}
              onClick={() => setDietFilter(dietFilter === 'veg' ? 'all' : 'veg')}
            >
              <span className="diet-dot veg-dot" /> Veg
            </button>
            <button
              type="button"
              className={`filter-pill ${dietFilter === 'nonveg' ? 'is-active' : ''}`}
              onClick={() => setDietFilter(dietFilter === 'nonveg' ? 'all' : 'nonveg')}
            >
              <span className="diet-dot nonveg-dot" /> Non-veg
            </button>
            <button
              type="button"
              className={`filter-pill fav-filter ${onlyFavorites ? 'is-active' : ''}`}
              onClick={() => setOnlyFavorites((v) => !v)}
              aria-pressed={onlyFavorites}
            >
              <Icon name="heart" size={14} filled={onlyFavorites} /> Saved
            </button>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="dish-grid">
            {filtered.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                qty={cartQty[dish.id] || 0}
                isFavorite={favorites.includes(dish.id)}
                onToggleFavorite={onToggleFavorite}
                onOpen={onOpenDish}
                onQuickAdd={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-emoji">🍽️</span>
            <h3>No dishes found</h3>
            <p>Try a different search term or clear your filters.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setCategory('All')
                setQuery('')
                setDietFilter('all')
                setOnlyFavorites(false)
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
