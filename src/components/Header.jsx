import { Icon } from './Icons.jsx'

const ORDER_MODES = [
  { id: 'delivery', label: 'Delivery', icon: 'bike' },
  { id: 'takeaway', label: 'Takeaway', icon: 'bag' },
  { id: 'dinein', label: 'Dine-in', icon: 'utensils' },
]

export default function Header({
  cartCount,
  cartTotal,
  orderMode,
  onOrderModeChange,
  onOpenCart,
  activeSection,
}) {
  return (
    <header className="site-header">
      <div className="announcement">
        <Icon name="sparkle" size={14} />
        <span>
          Complimentary delivery on orders above ₹799 · Use code <strong>SPICY10</strong> for 10% off
        </span>
        <Icon name="sparkle" size={14} />
      </div>

      <div className="header-inner container">
        <a className="brand" href="#top" aria-label="Spicy Chettinad Hotel home">
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark-letter">S</span>
          </span>
          <span className="brand-text">
            <strong>Spicy Chettinad</strong>
            <small>Hotel · Since 1998</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Primary">
          <a href="#menu" className={activeSection === 'menu' ? 'active' : ''}>
            Menu
          </a>
          <a href="#story" className={activeSection === 'story' ? 'active' : ''}>
            Our Story
          </a>
          <a href="#visit" className={activeSection === 'visit' ? 'active' : ''}>
            Visit Us
          </a>
        </nav>

        <div className="header-actions">
          <div className="mode-switch" role="group" aria-label="Order mode">
            {ORDER_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={`mode-btn ${orderMode === mode.id ? 'is-active' : ''}`}
                onClick={() => onOrderModeChange(mode.id)}
                aria-pressed={orderMode === mode.id}
                title={mode.label}
              >
                <Icon name={mode.icon} size={15} />
                <span>{mode.label}</span>
              </button>
            ))}
          </div>

          <button type="button" className="cart-trigger" onClick={onOpenCart}>
            <Icon name="cart" size={19} />
            <span className="cart-trigger-text">Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}
