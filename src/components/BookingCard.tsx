import { ChevronDown, Flag, Tag } from "lucide-react";
import type { Property } from "@/types/property";

interface BookingCardProps {
  property: Property;
}

export default function BookingCard({ property }: BookingCardProps) {
  return (
    <aside className="booking-sidebar" aria-label="Reservation details">
      <div className="discount-card">
        <Tag size={23} fill="#579b55" strokeWidth={1.5} aria-hidden="true" />
        <p>Get 10% off your next stay.<br /><a href="#reservation-terms">Terms apply</a></p>
        <button type="button" aria-label="Claim 10 percent off">Claim</button>
      </div>
      <div className="booking-card" id="reservation">
        <div className="booking-card-heading">
          <p className="booking-price">₹28,499 <span>for 5 nights</span></p>
        </div>
        <div className="booking-fields" aria-label="Choose stay details">
          <div className="booking-date-row">
            <div className="booking-field">
              <div><span>CHECK-IN</span><strong>10/18/2026</strong></div>
            </div>
            <div className="booking-field">
              <div><span>CHECKOUT</span><strong>10/23/2026</strong></div>
            </div>
          </div>
          <button className="booking-field guest-field" type="button" aria-label={`Guests, selected 2, maximum ${property.guests}`}>
            <div><span>GUESTS</span><strong>2 guests</strong></div>
            <ChevronDown size={17} className="guest-chevron" aria-hidden="true" />
          </button>
        </div>
        <p className="cancellation-note">Free cancellation before <strong>17 October</strong></p>
        <button className="reserve-button" type="button">Reserve</button>
        <p className="booking-note">You won&apos;t be charged yet</p>
      </div>
      <a className="report-listing" href="#report-listing"><Flag size={16} fill="currentColor" aria-hidden="true" />Report this listing</a>
    </aside>
  );
}