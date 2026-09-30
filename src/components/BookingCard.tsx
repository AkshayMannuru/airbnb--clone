"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Flag, Tag, Minus, Plus, CheckCircle2, AlertCircle, X, ShieldCheck } from "lucide-react";
import type { Property } from "@/types/property";
import { saveTrip, type TripItem } from "@/utils/userStore";

interface BookingCardProps {
  property: Property;
}

function getTodayDate() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function getTomorrowDate() {
  const today = getTodayDate();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
}

function getDefaultCheckoutDate(nights = 5) {
  const today = getTodayDate();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate() + nights);
}

function isSameDay(d1: Date | null, d2: Date | null) {
  if (!d1 || !d2) return false;
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

export default function BookingCard({ property }: BookingCardProps) {
  const [mounted, setMounted] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const [guestPickerOpen, setGuestPickerOpen] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [sweetAlert, setSweetAlert] = useState<{ open: boolean; type: "success" | "warning"; title: string; message: string } | null>(null);

  const datePickerRef = useRef<HTMLDivElement>(null);
  const guestPickerRef = useRef<HTMLDivElement>(null);

  // Date selection state
  const [checkIn, setCheckIn] = useState<Date | null>(() => getTodayDate());
  const [checkOut, setCheckOut] = useState<Date | null>(() => getDefaultCheckoutDate(5));
  const [selectingStep, setSelectingStep] = useState<"checkin" | "checkout">("checkin");

  // Determine active quick button selection dynamically
  const isTodaySelected = checkIn ? isSameDay(checkIn, getTodayDate()) : false;
  const isTomorrowSelected = checkIn ? isSameDay(checkIn, getTomorrowDate()) : false;
  const activeQuickSelection = isTodaySelected ? "today" : isTomorrowSelected ? "tomorrow" : null;

  // Guests state
  const [guests, setGuests] = useState({ adults: 2, children: 0, infants: 0, pets: 0 });

  const totalGuests = guests.adults + guests.children;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (termsModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [termsModalOpen]);

  // Auto-dismiss top-right toast alert after 4 seconds
  useEffect(() => {
    if (sweetAlert?.open) {
      const timer = setTimeout(() => {
        setSweetAlert(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [sweetAlert]);

  // Listen to date changes from DateRangeCalendar
  useEffect(() => {
    function handleDatesChanged(e: Event) {
      const customEvent = e as CustomEvent<{ checkIn: Date | null; checkOut: Date | null; claimed?: boolean }>;
      if (customEvent.detail) {
        setCheckIn(customEvent.detail.checkIn);
        setCheckOut(customEvent.detail.checkOut);
        if (typeof customEvent.detail.claimed === "boolean") {
          setClaimed(customEvent.detail.claimed);
        }
      }
    }
    window.addEventListener("airbnb:dates-changed", handleDatesChanged);
    return () => window.removeEventListener("airbnb:dates-changed", handleDatesChanged);
  }, []);

  const broadcastChange = (start: Date | null, end: Date | null, isClaimed?: boolean) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("airbnb:dates-changed", {
          detail: { checkIn: start, checkOut: end, claimed: isClaimed ?? claimed },
        })
      );
    }
  };

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
        setDatePickerOpen(false);
      }
      if (guestPickerRef.current && !guestPickerRef.current.contains(event.target as Node)) {
        setGuestPickerOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close modals/dropdowns on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDatePickerOpen(false);
        setGuestPickerOpen(false);
        setTermsModalOpen(false);
        setSweetAlert(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const diff = checkOut.getTime() - checkIn.getTime();
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const nights = calculateNights();
  const pricePerNight = 5699;
  const rawTotal = pricePerNight * (nights || 1);
  const finalTotal = claimed ? Math.round(rawTotal * 0.9) : rawTotal;

  const formatDate = (d: Date | null) => {
    if (!d) return "Add date";
    const m = (d.getMonth() + 1).toString().padStart(2, "0");
    const day = d.getDate().toString().padStart(2, "0");
    return `${m}/${day}/${d.getFullYear()}`;
  };

  const formatCancellationDate = () => {
    if (!checkIn) return "17 October";
    const cancelDate = new Date(checkIn);
    cancelDate.setDate(cancelDate.getDate() - 1);
    return cancelDate.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  };

  const handleSelectToday = () => {
    const start = getTodayDate();
    const end = getDefaultCheckoutDate(5);
    setCheckIn(start);
    setCheckOut(end);
    setDatePickerOpen(false);
    broadcastChange(start, end);
  };

  const handleSelectTomorrow = () => {
    const today = getTodayDate();
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 5);
    setCheckIn(start);
    setCheckOut(end);
    setDatePickerOpen(false);
    broadcastChange(start, end);
  };

  const updateGuest = (type: keyof typeof guests, delta: number) => {
    setGuests((prev) => {
      const currentVal = prev[type];
      if (delta < 0) {
        if (type === "adults" && currentVal <= 1) return prev;
        if (currentVal <= 0) return prev;
      }
      if (delta > 0) {
        if ((type === "adults" || type === "children") && totalGuests >= property.guests) return prev;
      }
      return { ...prev, [type]: Math.max(0, currentVal + delta) };
    });
  };

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(2026, 9, day);
    let nextCheckIn = checkIn;
    let nextCheckOut = checkOut;

    if (selectingStep === "checkin" || (checkIn && clickedDate < checkIn)) {
      nextCheckIn = clickedDate;
      nextCheckOut = null;
      setCheckIn(nextCheckIn);
      setCheckOut(nextCheckOut);
      setSelectingStep("checkout");
    } else {
      nextCheckOut = clickedDate;
      setCheckOut(nextCheckOut);
      setSelectingStep("checkin");
      setDatePickerOpen(false);
    }
    broadcastChange(nextCheckIn, nextCheckOut);
  };

  const handleReserve = () => {
    if (!checkIn || !checkOut) {
      setSweetAlert({
        open: true,
        type: "warning",
        title: "Please Select Dates",
        message: "Select your check-in and checkout dates to calculate pricing and proceed with your reservation.",
      });
      return;
    }
    if (totalGuests < 1) {
      setSweetAlert({
        open: true,
        type: "warning",
        title: "Please Add Guests",
        message: "Please select at least 1 guest for your reservation.",
      });
      return;
    }

    const confCode = `HM-GOA-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTripItem: TripItem = {
      id: `trip-${Date.now()}`,
      title: property.title,
      location: property.location,
      checkIn: formatDate(checkIn),
      checkOut: formatDate(checkOut),
      nights: nights,
      guests: `${totalGuests} guest${totalGuests > 1 ? "s" : ""}${guests.infants > 0 ? `, ${guests.infants} infant` : ""}`,
      totalPrice: `₹${finalTotal.toLocaleString()}${claimed ? " (10% Off)" : ""}`,
      status: "Confirmed",
      image: property.images[0]?.src || "/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg",
      host: property.hostName,
      confirmationCode: confCode,
      bookedAt: "Just now",
    };

    saveTrip(newTripItem);

    setSweetAlert({
      open: true,
      type: "success",
      title: "Reservation Confirmed & Saved! 🎉",
      message: `Your reservation request for ${nights} night${nights > 1 ? "s" : ""} (${formatDate(checkIn)} – ${formatDate(checkOut)}) for ${totalGuests} guest${totalGuests > 1 ? "s" : ""} has been saved to "My Trips & Reservations".`,
    });
  };

  return (
    <aside className="booking-sidebar" aria-label="Reservation details">
      {/* 10% OFF DISCOUNT CARD */}
      <div className="discount-card">
        <Tag size={23} fill={claimed ? "#ff385c" : "#579b55"} strokeWidth={1.5} aria-hidden="true" />
        <p>
          Get 10% off your next stay.<br />
          <button
            type="button"
            className="terms-link-btn"
            onClick={() => setTermsModalOpen(true)}
          >
            Terms apply
          </button>
        </p>
        <button
          type="button"
          onClick={() => {
            const next = !claimed;
            setClaimed(next);
            broadcastChange(checkIn, checkOut, next);
          }}
          aria-label="Claim 10 percent off"
        >
          {claimed ? "Claimed ✓" : "Claim"}
        </button>
      </div>

      {/* BOOKING CARD */}
      <div className="booking-card" id="reservation">
        {/* PRICE HEADING ROW WITH TODAY / TOMORROW BUTTONS */}
        <div className="booking-card-heading">
          <div className="price-and-quick-dates">
            <p className="booking-price">
              {checkIn && checkOut ? (
                <>
                  ₹{finalTotal.toLocaleString()} <span>for {nights} night{nights > 1 ? "s" : ""}</span>
                </>
              ) : (
                <>
                  ₹{pricePerNight.toLocaleString()} <span>night</span>
                </>
              )}
            </p>
            <div className="quick-dates-buttons" aria-label="Quick date options">
              <button
                type="button"
                className={`quick-date-btn${activeQuickSelection === "today" ? " active" : ""}`}
                onClick={handleSelectToday}
              >
                Today
              </button>
              <button
                type="button"
                className={`quick-date-btn${activeQuickSelection === "tomorrow" ? " active" : ""}`}
                onClick={handleSelectTomorrow}
              >
                Tomorrow
              </button>
            </div>
          </div>
        </div>

        <div className="booking-fields" aria-label="Choose stay details">
          {/* DATE SELECTION ROW */}
          <div className="booking-date-row" style={{ position: "relative" }} ref={datePickerRef}>
            <button
              className={`booking-field${datePickerOpen && selectingStep === "checkin" ? " is-active" : ""}`}
              type="button"
              onClick={() => {
                setSelectingStep("checkin");
                setDatePickerOpen(!datePickerOpen || selectingStep !== "checkin");
                setGuestPickerOpen(false);
              }}
            >
              <div><span>CHECK-IN</span><strong>{formatDate(checkIn)}</strong></div>
            </button>
            <button
              className={`booking-field${datePickerOpen && selectingStep === "checkout" ? " is-active" : ""}`}
              type="button"
              onClick={() => {
                setSelectingStep("checkout");
                setDatePickerOpen(!datePickerOpen || selectingStep !== "checkout");
                setGuestPickerOpen(false);
              }}
            >
              <div><span>CHECKOUT</span><strong>{formatDate(checkOut)}</strong></div>
            </button>

            {/* DATE PICKER DROPDOWN */}
            {datePickerOpen && (
              <div className="date-picker-dropdown">
                <div className="date-picker-header">
                  <strong>{selectingStep === "checkin" ? "Select check-in date" : "Select checkout date"}</strong>
                  <button type="button" onClick={() => setDatePickerOpen(false)} aria-label="Close date picker"><X size={16} /></button>
                </div>
                <div className="date-picker-month-title">October 2026</div>
                <div className="date-picker-grid">
                  {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                    <span key={i} className="day-header">{d}</span>
                  ))}
                  {/* Empty offsets for Oct 1st (Thursday = 4) */}
                  {Array.from({ length: 4 }).map((_, i) => (
                    <span key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: 31 }).map((_, i) => {
                    const day = i + 1;
                    const date = new Date(2026, 9, day);
                    const isCheckIn = checkIn && date.getTime() === checkIn.getTime();
                    const isCheckOut = checkOut && date.getTime() === checkOut.getTime();
                    const inRange = checkIn && checkOut && date > checkIn && date < checkOut;
                    return (
                      <button
                        key={day}
                        type="button"
                        className={`date-cell${isCheckIn ? " is-checkin" : ""}${isCheckOut ? " is-checkout" : ""}${inRange ? " in-range" : ""}`}
                        onClick={() => handleDateClick(day)}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
                <div className="date-picker-footer">
                  <button type="button" className="clear-dates-btn" onClick={() => { setCheckIn(null); setCheckOut(null); setSelectingStep("checkin"); broadcastChange(null, null); }}>Clear dates</button>
                  <button type="button" className="close-dates-btn" onClick={() => setDatePickerOpen(false)}>Done</button>
                </div>
              </div>
            )}
          </div>

          {/* GUEST PICKER ROW */}
          <div style={{ position: "relative" }} ref={guestPickerRef}>
            <button
              className={`booking-field guest-field${guestPickerOpen ? " is-active" : ""}`}
              type="button"
              onClick={() => {
                setGuestPickerOpen(!guestPickerOpen);
                setDatePickerOpen(false);
              }}
              aria-label={`Guests, selected ${totalGuests}, maximum ${property.guests}`}
            >
              <div>
                <span>GUESTS</span>
                <strong>
                  {totalGuests > 0 ? (
                    <>
                      {totalGuests} guest{totalGuests > 1 ? "s" : ""}
                      {guests.infants > 0 ? `, ${guests.infants} infant${guests.infants > 1 ? "s" : ""}` : ""}
                      {guests.pets > 0 ? `, ${guests.pets} pet${guests.pets > 1 ? "s" : ""}` : ""}
                    </>
                  ) : (
                    "Add guests"
                  )}
                </strong>
              </div>
              <ChevronDown size={17} className={`guest-chevron${guestPickerOpen ? " rotate-180" : ""}`} aria-hidden="true" />
            </button>

            {/* GUEST PICKER DROPDOWN */}
            {guestPickerOpen && (
              <div className="guest-picker-dropdown">
                <div className="guest-row">
                  <div><strong>Adults</strong><span>Age 13+</span></div>
                  <div className="counter-controls">
                    <button type="button" onClick={() => updateGuest("adults", -1)} disabled={guests.adults <= 1} aria-label="Decrease adults"><Minus size={14} /></button>
                    <span>{guests.adults}</span>
                    <button type="button" onClick={() => updateGuest("adults", 1)} disabled={totalGuests >= property.guests} aria-label="Increase adults"><Plus size={14} /></button>
                  </div>
                </div>
                <div className="guest-row">
                  <div><strong>Children</strong><span>Ages 2–12</span></div>
                  <div className="counter-controls">
                    <button type="button" onClick={() => updateGuest("children", -1)} disabled={guests.children <= 0} aria-label="Decrease children"><Minus size={14} /></button>
                    <span>{guests.children}</span>
                    <button type="button" onClick={() => updateGuest("children", 1)} disabled={totalGuests >= property.guests} aria-label="Increase children"><Plus size={14} /></button>
                  </div>
                </div>
                <div className="guest-row">
                  <div><strong>Infants</strong><span>Under 2</span></div>
                  <div className="counter-controls">
                    <button type="button" onClick={() => updateGuest("infants", -1)} disabled={guests.infants <= 0} aria-label="Decrease infants"><Minus size={14} /></button>
                    <span>{guests.infants}</span>
                    <button type="button" onClick={() => updateGuest("infants", 1)} aria-label="Increase infants"><Plus size={14} /></button>
                  </div>
                </div>
                <div className="guest-row">
                  <div><strong>Pets</strong><span>Service animals welcome</span></div>
                  <div className="counter-controls">
                    <button type="button" onClick={() => updateGuest("pets", -1)} disabled={guests.pets <= 0} aria-label="Decrease pets"><Minus size={14} /></button>
                    <span>{guests.pets}</span>
                    <button type="button" onClick={() => updateGuest("pets", 1)} aria-label="Increase pets"><Plus size={14} /></button>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "8px" }}>
                  <span style={{ fontSize: "12px", color: "#717171" }}>Max {property.guests} guests</span>
                  <button className="guest-picker-close" type="button" onClick={() => setGuestPickerOpen(false)}>Close</button>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="cancellation-note">Free cancellation before <strong>{formatCancellationDate()}</strong></p>

        <button className="reserve-button" type="button" onClick={handleReserve}>
          Reserve
        </button>

        <p className="booking-note">You won&apos;t be charged yet</p>
      </div>

      <a className="report-listing" href="#reservation"><Flag size={16} fill="currentColor" aria-hidden="true" />Report this listing</a>

      {/* TERMS & CONDITIONS MODAL (Rendered in document.body via Portal) */}
      {mounted && termsModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setTermsModalOpen(false)}>
          <div className="airbnb-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row">
              <ShieldCheck size={28} color="#ff385c" />
              <h2>10% Discount Terms & Conditions</h2>
              <button type="button" className="modal-close-btn" onClick={() => setTermsModalOpen(false)} aria-label="Close modal"><X size={20} /></button>
            </div>
            <div className="modal-body-content">
              <ul>
                <li>The 10% promotional discount applies to the base nightly room rate for stays at Amor De Goa by Mirashya Homes.</li>
                <li>Valid for stay dates selected within 2026.</li>
                <li>Discount is applied automatically upon claiming and calculating total stay cost.</li>
                <li>Standard cancellation and refund policies apply as outlined in the listing details.</li>
                <li>Cannot be combined with any other offer, coupon, or prior booking.</li>
              </ul>
            </div>
            <div className="modal-footer-row">
              <button className="airbnb-btn-primary" type="button" onClick={() => setTermsModalOpen(false)}>Understand & Close</button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* CUSTOM AIRBNB TOP-RIGHT SWEET ALERT TOAST */}
      {mounted && sweetAlert?.open && createPortal(
        <div className="airbnb-top-right-toast-container">
          <div className="airbnb-top-right-toast" onClick={(e) => e.stopPropagation()}>
            <div
              className="toast-icon-wrapper"
              style={{
                background: sweetAlert.type === "success" ? "#e6f4ea" : "#fff0f3",
              }}
            >
              {sweetAlert.type === "success" ? (
                <CheckCircle2 size={22} color="#137333" strokeWidth={2} />
              ) : (
                <AlertCircle size={22} color="#e31c5f" strokeWidth={2} />
              )}
            </div>
            <div className="toast-body-content">
              <h4>{sweetAlert.title}</h4>
              <p>{sweetAlert.message}</p>
            </div>
            <button
              type="button"
              className="toast-close-btn"
              onClick={() => setSweetAlert(null)}
              aria-label="Close notification"
            >
              <X size={16} />
            </button>
            <div className="toast-progress-bar" />
          </div>
        </div>,
        document.body
      )}
    </aside>
  );
}