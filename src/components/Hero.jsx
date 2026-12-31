import { Icon } from './Icons.jsx'

export default function Hero({ orderMode, onBrowseMenu }) {
  return (
    <section className="hero" id="top">
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="hero-pattern" aria-hidden="true" />

      <div className="hero-inner container">
        <div className="hero-copy">
          <div className="eyebrow">
            <Icon name="flame" size={14} />
            <span>Authentic Chettinad · Stone-Ground Spices</span>
          </div>
          <h1>
            A <em>Spicy</em> Feast,
            <br />
            The Chettinad Way
          </h1>
          <p>
            From fiery ghee roasts and peppery lamb curries to dum-sealed Karaikudi biryanis,
            every plate at Spicy Chettinad Hotel is slow-cooked with bold, unapologetic flavour.
          </p>

          <div className="hero-cta">
            <button type="button" className="btn btn-primary" onClick={onBrowseMenu}>
              Explore the Menu <Icon name="arrowRight" size={18} />
            </button>
            <a className="btn btn-ghost" href="#story">
              Our Story
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>28+</strong>
              <span>Signature Dishes</span>
            </div>
            <div className="stat-divider" />
            <div>
              <strong>4.9★</strong>
              <span>Guest Rating</span>
            </div>
            <div className="stat-divider" />
            <div>
              <strong>30 min</strong>
              <span>Avg. Delivery</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-plate">
            <div className="plate-ring plate-ring-outer" />
            <div className="plate-ring plate-ring-inner" />
            <div className="plate-food">
              <span className="food-emoji food-main">🍛</span>
              <span className="food-emoji food-sub-one">🫓</span>
              <span className="food-emoji food-sub-two">🍗</span>
              <span className="food-emoji food-sub-three">🥭</span>
            </div>
          </div>

          <div className="floating-card floating-card-top">
            <span className="floating-icon">🔥</span>
            <div>
              <strong>Fresh off the fire</strong>
              <small>Cooked to order, never reheated</small>
            </div>
          </div>
          <div className="floating-card floating-card-bottom">
            <span className="floating-icon">🛵</span>
            <div>
              <strong>{orderMode === 'delivery' ? 'Delivery in ~30 min' : 'Ready in ~20 min'}</strong>
              <small>Packed with care, sealed hot</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
