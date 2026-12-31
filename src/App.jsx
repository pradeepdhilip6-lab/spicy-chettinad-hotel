import { useCallback, useEffect, useMemo, useState } from 'react'
import { MENU } from './data/menu.js'
import { getCartTotals } from './utils/pricing.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import MenuSection from './components/MenuSection.jsx'
import ShowcaseAndReviews from './components/ShowcaseAndReviews.jsx'
import StoryAndVisit from './components/StoryAndVisit.jsx'
import DishModal from './components/DishModal.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import CheckoutModal from './components/CheckoutModal.jsx'
import OrderConfirmation from './components/OrderConfirmation.jsx'
import { Icon } from './components/Icons.jsx'

const STORAGE_KEY = 'spicy-chettinad-hotel-v1'

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

export default function App() {
  const saved = useMemo(loadSaved, [])

  const [cart, setCart] = useState(saved.cart || [])
  const [favorites, setFavorites] = useState(saved.favorites || [])
  const [orders, setOrders] = useState(saved.orders || [])
  const [orderMode, setOrderMode] = useState(saved.orderMode || 'delivery')
  const [promoApplied, setPromoApplied] = useState(false)
  const [selectedDish, setSelectedDish] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [confirmationOrder, setConfirmationOrder] = useState(null)
  const [toast, setToast] = useState('')
  const [activeSection, setActiveSection] = useState('menu')

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ cart, favorites, orders, orderMode }),
      )
    } catch {
      // Storage may be unavailable in private browsing; ignore.
    }
  }, [cart, favorites, orders, orderMode])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const onScroll = () => {
      const menu = document.getElementById('menu')
      const story = document.getElementById('story')
      const visit = document.getElementById('visit')
      const y = window.scrollY + 220
      if (visit && y >= visit.offsetTop) setActiveSection('visit')
      else if (story && y >= story.offsetTop) setActiveSection('story')
      else if (menu && y >= menu.offsetTop) setActiveSection('menu')
      else setActiveSection('')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const showToast = useCallback((message) => setToast(message), [])

  const addToCart = useCallback(
    (dish, quantity = 1, addOnIds = []) => {
      const sortedAddOns = [...addOnIds].sort()
      const key = `${dish.id}::${sortedAddOns.join(',')}`
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key)
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
          )
        }
        return [
          ...prev,
          {
            key,
            dishId: dish.id,
            name: dish.name,
            price: dish.price,
            emoji: dish.emoji,
            tone: dish.tone,
            addOnIds: sortedAddOns,
            quantity,
          },
        ]
      })
      showToast(`${dish.name} added to your order`)
    },
    [showToast],
  )

  const quickAdd = useCallback(
    (dishId, delta) => {
      const dish = MENU.find((d) => d.id === dishId)
      if (!dish) return
      const key = `${dish.id}::`
      if (delta < 0) {
        setCart((prev) =>
          prev
            .map((item) =>
              item.key === key ? { ...item, quantity: item.quantity - 1 } : item,
            )
            .filter((item) => item.quantity > 0),
        )
        return
      }
      addToCart(dish, 1, [])
    },
    [addToCart],
  )

  const updateQty = useCallback((key, quantity) => {
    setCart((prev) =>
      quantity <= 0
        ? prev.filter((item) => item.key !== key)
        : prev.map((item) => (item.key === key ? { ...item, quantity } : item)),
    )
  }, [])

  const removeItem = useCallback((key) => {
    setCart((prev) => prev.filter((item) => item.key !== key))
  }, [])

  const toggleFavorite = useCallback((dishId) => {
    setFavorites((prev) =>
      prev.includes(dishId) ? prev.filter((id) => id !== dishId) : [...prev, dishId],
    )
  }, [])

  const placeOrder = useCallback((order) => {
    setOrders((prev) => [order, ...prev].slice(0, 20))
    setCart([])
    setPromoApplied(false)
    setCheckoutOpen(false)
    setCartOpen(false)
    setConfirmationOrder(order)
  }, [])

  const totals = getCartTotals(cart, orderMode, promoApplied)

  const browseMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <div className="page-backdrop" aria-hidden="true" />
      <div className="page-ornament" aria-hidden="true" />

      <Header
        cartCount={totals.itemCount}
        cartTotal={totals.total}
        orderMode={orderMode}
        onOrderModeChange={(mode) => {
          setOrderMode(mode)
          showToast(`Switched to ${mode === 'dinein' ? 'Dine-in' : mode === 'takeaway' ? 'Takeaway' : 'Delivery'}`)
        }}
        onOpenCart={() => setCartOpen(true)}
        activeSection={activeSection}
      />

      <main>
        <Hero orderMode={orderMode} onBrowseMenu={browseMenu} />
        <MenuSection
          cart={cart}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onOpenDish={setSelectedDish}
          onAddToCart={quickAdd}
        />
        <ShowcaseAndReviews onOpenDish={setSelectedDish} onQuickAdd={quickAdd} />
        <StoryAndVisit />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              <span className="brand-mark-letter">N</span>
            </span>
            <div>
              <strong>Spicy Chettinad Hotel</strong>
              <p>Bold stone-ground Chettinad flavours, since 1998.</p>
            </div>
          </div>
          <div className="footer-links">
            <a href="#menu">Menu</a>
            <a href="#story">Our Story</a>
            <a href="#visit">Visit Us</a>
            <button type="button" onClick={() => setCartOpen(true)}>
              Your Order
            </button>
          </div>
          <p className="footer-copy">© {new Date().getFullYear()} Spicy Chettinad Hotel · Crafted with spice &amp; soul.</p>
        </div>
      </footer>

      {totals.itemCount > 0 && !cartOpen && !checkoutOpen && !confirmationOrder && (
        <button type="button" className="mobile-cart-bar" onClick={() => setCartOpen(true)}>
          <span className="mobile-cart-left">
            <Icon name="cart" size={18} />
            <strong>{totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}</strong>
          </span>
          <span>View Cart · ₹{totals.total}</span>
        </button>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <Icon name="check" size={16} /> {toast}
        </div>
      )}

      <DishModal
        dish={selectedDish}
        isFavorite={selectedDish ? favorites.includes(selectedDish.id) : false}
        onToggleFavorite={toggleFavorite}
        onClose={() => setSelectedDish(null)}
        onAdd={(dish, quantity, addOnIds) => {
          addToCart(dish, quantity, addOnIds)
          setSelectedDish(null)
        }}
      />

      <CartDrawer
        open={cartOpen}
        cart={cart}
        orderMode={orderMode}
        promoApplied={promoApplied}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onApplyPromo={(applied) => {
          setPromoApplied(applied)
          showToast('Promo code SPICY10 applied!')
        }}
        onRemovePromo={() => setPromoApplied(false)}
        onCheckout={() => {
          setCartOpen(false)
          setCheckoutOpen(true)
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        cart={cart}
        orderMode={orderMode}
        promoApplied={promoApplied}
        onClose={() => setCheckoutOpen(false)}
        onBack={() => {
          setCheckoutOpen(false)
          setCartOpen(true)
        }}
        onPlaceOrder={placeOrder}
      />

      <OrderConfirmation order={confirmationOrder} onClose={() => setConfirmationOrder(null)} />
    </div>
  )
}
