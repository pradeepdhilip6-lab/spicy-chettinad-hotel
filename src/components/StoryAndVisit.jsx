import { Icon } from './Icons.jsx'

export default function StoryAndVisit() {
  return (
    <>
      <section className="story-section" id="story">
        <div className="story-bg" aria-hidden="true" />
        <div className="container story-inner">
          <div className="story-content">
            <span className="section-kicker">Our Story</span>
            <h2>Where every meal feels like a celebration</h2>
            <p>
              Born in 1998 in the spice-rich town of Karaikudi, Spicy Chettinad Hotel was built on
              one simple promise: roast the spices fresh, never hold back the chilli, and cook every
              curry with the generosity of a Chettinad household.
            </p>
            <p>
              Star anise, kalpasi, marathi mokku and hand-pounded Byadgi chillies are roasted in
              copper pans each morning, our curries rest overnight, and our biryanis are sealed on
              dum until the aroma fills the entire dining room.
            </p>
            <div className="story-highlights">
              <div>
                <Icon name="flame" size={18} />
                <span>Signature hot &amp; fiery Chettinad masalas</span>
              </div>
              <div>
                <Icon name="leaf" size={18} />
                <span>Seasonal, locally sourced produce</span>
              </div>
              <div>
                <Icon name="sparkle" size={18} />
                <span>Slow-cooked, never reheated</span>
              </div>
            </div>
          </div>

          <div className="story-quote">
            <span className="quote-mark" aria-hidden="true">“</span>
            <blockquote>
              Food is not just served at Spicy Chettinad Hotel — it is celebrated, shared, and remembered.
            </blockquote>
            <div className="quote-author">
              <span className="quote-avatar">SC</span>
              <div>
                <strong>The Chettinad Family</strong>
                <small>Est. 1998 · Karaikudi</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="visit-section" id="visit">
        <div className="container">
          <div className="visit-card">
            <div className="visit-copy">
              <span className="section-kicker">Visit Us</span>
              <h2>Pull up a chair at the Grand Table</h2>
              <p>Open every day for lunch, dinner and those unhurried filter coffee afternoons.</p>

              <div className="visit-details">
                <div className="visit-detail">
                  <span className="visit-icon"><Icon name="mapPin" size={19} /></span>
                  <div>
                    <strong>Find us</strong>
                    <span>18, Karaikudi Main Road, Chettinad, Sivaganga 630 206</span>
                  </div>
                </div>
                <div className="visit-detail">
                  <span className="visit-icon"><Icon name="clock" size={19} /></span>
                  <div>
                    <strong>Hours</strong>
                    <span>Mon–Sun · 11:30 AM – 11:00 PM</span>
                  </div>
                </div>
                <div className="visit-detail">
                  <span className="visit-icon"><Icon name="phone" size={19} /></span>
                  <div>
                    <strong>Reservations &amp; orders</strong>
                    <span>+91 45 6222 8899</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="visit-art" aria-hidden="true">
              <div className="visit-art-frame">
                <span className="visit-emoji">🍽️</span>
                <div className="visit-art-caption">
                  <strong>Grand Dining Room</strong>
                  <small>Seats 120 · Private family halls available</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
