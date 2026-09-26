import { ArrowLeft, ArrowRight, CalendarDays, House, KeyRound, Shield, UserRound } from "lucide-react";
import type { Property } from "@/types/property";

interface ListingBottomSectionsProps {
  property: Property;
}

const coHosts = ["Sharath", "Aman Dev Paha", "Maria Karen Priyanka", "Simran", "Pallavi", "Sanyukta", "Shruti", "Amisha"];

const nearbyStays = [
  { title: "Beautiful Studio with a view to die for", price: "₹23,600", rating: "4.91", style: "balcony" },
  { title: "NAQAB - 1bhk with private pool", price: "₹42,218", rating: "4.95", style: "bright" },
  { title: "Greentique Luxury Flat with plunge pool, Calangute", price: "₹44,506", rating: "4.94", style: "teal" },
  { title: "The Tropical Studio | 5 mins to Beach", price: "₹22,824", rating: "4.96", style: "tropical" },
  { title: "Luxury Casa Bella 1BHK with plunge pool, Calangute", price: "₹39,942", rating: "4.95", style: "modern" },
];

export default function ListingBottomSections({ property }: ListingBottomSectionsProps) {
  return (
    <div className="listing-bottom-sections">
      <section className="bottom-section location-section" id="location" aria-labelledby="location-heading">
        <h2 id="location-heading">Where you&apos;ll be</h2>
        <p className="location-label">{property.location}</p>
        <div className="map-placeholder map-placeholder-wide" role="img" aria-label={`Map illustration showing the approximate area of ${property.location}`}>
          <span className="map-road map-road-one" />
          <span className="map-road map-road-two" />
          <span className="map-park map-park-one" />
          <span className="map-park map-park-two" />
          <span className="map-pin"><House size={24} aria-hidden="true" /></span>
          <button className="map-search-button" type="button" aria-label="Search this area"><span>⌕</span></button>
          <div className="map-zoom-controls" aria-label="Map zoom controls">
            <button type="button" aria-label="Zoom in">+</button>
            <button type="button" aria-label="Zoom out">−</button>
          </div>
        </div>
        <p className="location-note">Exact location will be provided after booking.</p>
        <div className="neighborhood-highlights">
          <h3>Neighbourhood highlights</h3>
          <p>Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafes, and popular attractions.</p>
          <button className="inline-link" type="button">Show more <span aria-hidden="true">›</span></button>
        </div>
      </section>

      <section className="bottom-section meet-host-section" id="host" aria-labelledby="meet-host-heading">
        <h2 id="meet-host-heading">Meet your host</h2>
        <div className="host-layout">
          <div className="host-profile-column">
            <article className="host-profile-card">
              <div className="host-logo-avatar"><span>MIRASHYA</span><small>HOMES</small><i aria-hidden="true">✓</i></div>
              <h3>Mirashya<br />Homes</h3>
              <p>Host</p>
              <div className="host-profile-stats">
                <strong>1,463</strong><span>Reviews</span>
                <strong>4.68★</strong><span>Rating</span>
                <strong>2</strong><span>Years hosting</span>
              </div>
            </article>
            <ul className="host-facts">
              <li><UserRound size={18} aria-hidden="true" />Born in the 80s</li>
              <li><House size={18} aria-hidden="true" />Where I went to school: NMAM CoA</li>
            </ul>
          </div>
          <div className="host-extra-column">
            <h3>Co-hosts</h3>
            <ul className="co-host-list">
              {coHosts.map((name, index) => (
                <li key={name}>
                  <span className={`co-host-avatar co-host-avatar-${index % 4}`}>{name.charAt(0)}</span>
                  {name}
                </li>
              ))}
            </ul>
            <div className="host-details">
              <h3>Host details</h3>
              <p>Response rate: 100%</p>
              <p>Responds within an hour</p>
              <button className="outline-button message-host-button" type="button">Message host</button>
              <p className="host-contact-note"><Shield size={15} aria-hidden="true" />To help protect your payment, always use Airbnb to send money and communicate with hosts.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bottom-section things-to-know-section" aria-labelledby="things-to-know-heading">
        <h2 id="things-to-know-heading">Things to know</h2>
        <div className="things-to-know-grid">
          <article>
            <CalendarDays size={22} aria-hidden="true" />
            <h3>Cancellation policy</h3>
            <p>Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.</p>
            <p>Review this host&apos;s full policy for details.</p>
            <a href="#reservation">Learn more</a>
          </article>
          <article>
            <KeyRound size={22} aria-hidden="true" />
            <h3>House rules</h3>
            <p>Check-in after 2:00 pm</p>
            <p>Checkout before 11:00 am</p>
            <p>{property.guests} guests maximum</p>
            <a href="#reservation">Learn more</a>
          </article>
          <article>
            <Shield size={22} aria-hidden="true" />
            <h3>Safety &amp; property</h3>
            <p>Carbon monoxide alarm not reported</p>
            <p>Smoke alarm not reported</p>
            <p>Exterior security cameras on property</p>
            <a href="#amenities">Learn more</a>
          </article>
        </div>
      </section>

      <section className="bottom-section nearby-stays-section" aria-labelledby="nearby-stays-heading">
        <div className="nearby-stays-heading-row">
          <h2 id="nearby-stays-heading">More stays nearby</h2>
          <div className="nearby-carousel-controls"><span>1 / 2</span><button type="button" aria-label="Previous stays"><ArrowLeft size={16} /></button><button type="button" aria-label="Next stays"><ArrowRight size={16} /></button></div>
        </div>
        <div className="nearby-stays-grid">
          {nearbyStays.map((stay) => (
            <article className="nearby-stay-card" key={stay.title}>
              <div className={`nearby-stay-art nearby-art-${stay.style}`} role="img" aria-label={`Illustration for ${stay.title}`}>
                <span className="nearby-art-window" /><span className="nearby-art-sofa" /><span className="nearby-art-plant" />
                <button type="button" aria-label={`Save ${stay.title}`} className="nearby-save-button">♡</button>
              </div>
              <h3>{stay.title}</h3>
              <p>{stay.price} <span aria-hidden="true">★</span> {stay.rating}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
