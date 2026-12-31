import { MENU, formatPrice } from '../data/menu.js'
import { Icon } from './Icons.jsx'

const SPECIAL_IDS = ['royal-chicken-biryani', 'ghee-roast-chicken', 'royal-thali']

const REVIEWS = [
  {
    name: 'Ananya Krishnan',
    meta: 'Chennai · Dined in',
    rating: 5,
    text: 'The Mangalorean Ghee Roast is worth the drive alone. Warm hospitality, generous portions, and the payasam tastes like home.',
  },
  {
    name: 'Rohan Mehta',
    meta: 'Velachery · Ordered delivery',
    rating: 5,
    text: 'Royal Chicken Biryani arrived piping hot in a sealed handi. Every spoonful had saffron, smoke and real slow-cooked flavour.',
  },
  {
    name: 'Meenakshi Sundaram',
    meta: 'Adyar · Family celebration',
    rating: 5,
    text: 'We celebrated my father’s birthday with the Family Feast Box. Everyone asked where we ordered from — Spicy Chettinad Hotel never disappoints.',
  },
]

export default function ShowcaseAndReviews({ onOpenDish, onQuickAdd }) {
  const specials = SPECIAL_IDS.map((id) => MENU.find((d) => d.id === id)).filter(Boolean)

  return (
    <>
      <section className="specials-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">From the Grand Kitchen</span>
              <h2>Chef&apos;s signature specials</h2>
              <p>The three dishes our guests come back for, again and again.</p>
            </div>
            <a className="specials-link" href="#menu">
              See full menu <Icon name="arrowRight" size={16} />
            </a>
          </div>

          <div className="specials-grid">
            {specials.map((dish, index) => (
              <article key={dish.id} className={`special-card tone-${dish.tone}`}>
                <div className="special-overlay" />
                <span className="special-number">0{index + 1}</span>
                {dish.badge && <span className="dish-badge special-badge">{dish.badge}</span>}
                <span className="special-emoji" aria-hidden="true">{dish.emoji}</span>
                <div className="special-content">
                  <div className="special-meta">
                    <span className="dish-rating">
                      <Icon name="star" size={14} filled /> {dish.rating.toFixed(1)}
                    </span>
                    <span>{dish.prepTime}</span>
                  </div>
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                  <div className="special-footer">
                    <strong>{formatPrice(dish.price)}</strong>
                    <div className="special-actions">
                      <button type="button" className="special-detail" onClick={() => onOpenDish(dish)}>
                        Details
                      </button>
                      <button type="button" className="add-btn" onClick={() => onQuickAdd(dish.id, 1)}>
                        <Icon name="plus" size={16} /> Add
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="reviews-section">
        <div className="reviews-bg" aria-hidden="true" />
        <div className="container reviews-inner">
          <div className="reviews-head">
            <span className="section-kicker">Guest Love</span>
            <h2>What our table says about us</h2>
          </div>
          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <article className="review-card" key={review.name}>
                <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Icon key={i} name="star" size={15} filled />
                  ))}
                </div>
                <p>“{review.text}”</p>
                <div className="review-author">
                  <span className="review-avatar">{review.name[0]}</span>
                  <div>
                    <strong>{review.name}</strong>
                    <small>{review.meta}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
