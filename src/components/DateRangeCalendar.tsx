"use client";

import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const initialCheckIn = new Date(2026, 9, 18);
const initialCheckout = new Date(2026, 9, 23);
const unavailableDates = new Set([
  "2026-11-18",
  "2026-11-19",
  "2026-11-20",
  "2026-11-21",
  "2026-11-22",
  "2026-11-23",
  "2026-11-24",
  "2026-11-29",
  "2026-11-30",
]);
const weekDays = ["S", "M", "T", "W", "T", "F", "S"];

function getDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatShortDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function countNights(checkIn: Date, checkout: Date) {
  return Math.round((checkout.getTime() - checkIn.getTime()) / 86_400_000);
}

function broadcastDatesChange(checkIn: Date | null, checkOut: Date | null) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("airbnb:dates-changed", {
        detail: { checkIn, checkOut },
      })
    );
  }
}

function getTodayDate() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function getDefaultCheckoutDate(nights = 5) {
  const today = getTodayDate();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate() + nights);
}

interface MonthCalendarProps {
  month: Date;
  checkIn: Date | null;
  checkout: Date | null;
  onSelect: (date: Date) => void;
}

function MonthCalendar({ month, checkIn, checkout, onSelect }: MonthCalendarProps) {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells = Array.from({ length: firstWeekday + daysInMonth }, (_, index) =>
    index < firstWeekday ? null : index - firstWeekday + 1,
  );

  return (
    <section className="calendar-month" aria-label={month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}>
      <h3>{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h3>
      <div className="calendar-weekdays" aria-hidden="true">
        {weekDays.map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
      </div>
      <div className="calendar-days">
        {cells.map((day, index) => {
          if (day === null) return <span className="calendar-day calendar-day-empty" key={`empty-${index}`} />;

          const date = new Date(year, monthIndex, day);
          const dateKey = getDateKey(date);
          const unavailable = unavailableDates.has(dateKey);
          const isCheckIn = checkIn !== null && getDateKey(checkIn) === dateKey;
          const isCheckout = checkout !== null && getDateKey(checkout) === dateKey;
          const inRange = checkIn !== null && checkout !== null && date > checkIn && date < checkout;
          const className = [
            "calendar-day",
            isCheckIn ? "is-check-in" : "",
            isCheckout ? "is-checkout" : "",
            isCheckIn && checkout !== null ? "has-checkout" : "",
            isCheckout && checkIn !== null ? "has-checkin" : "",
            inRange ? "is-in-range" : "",
            unavailable ? "is-unavailable" : "",
          ].filter(Boolean).join(" ");

          return (
            <button
              className={className}
              type="button"
              key={dateKey}
              disabled={unavailable}
              aria-pressed={isCheckIn || isCheckout}
              aria-label={date.toLocaleDateString("en-US", { dateStyle: "full" })}
              onClick={() => onSelect(date)}
            >
              <span>{day}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default function DateRangeCalendar() {
  const [visibleMonth, setVisibleMonth] = useState<Date>(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [checkIn, setCheckIn] = useState<Date | null>(() => getTodayDate());
  const [checkout, setCheckout] = useState<Date | null>(() => getDefaultCheckoutDate(5));

  // Sync state with global date changes from BookingCard
  useEffect(() => {
    function handleDatesChanged(e: Event) {
      const customEvent = e as CustomEvent<{ checkIn: Date | null; checkOut: Date | null }>;
      if (customEvent.detail) {
        setCheckIn(customEvent.detail.checkIn);
        setCheckout(customEvent.detail.checkOut);
      }
    }
    window.addEventListener("airbnb:dates-changed", handleDatesChanged);
    return () => window.removeEventListener("airbnb:dates-changed", handleDatesChanged);
  }, []);

  const selectDate = (date: Date) => {
    let nextCheckIn = checkIn;
    let nextCheckout = checkout;

    if (checkIn === null || checkout !== null) {
      nextCheckIn = date;
      nextCheckout = null;
    } else if (date <= checkIn) {
      nextCheckIn = date;
      nextCheckout = null;
    } else {
      nextCheckout = date;
    }

    setCheckIn(nextCheckIn);
    setCheckout(nextCheckout);
    broadcastDatesChange(nextCheckIn, nextCheckout);
  };

  const clearDates = () => {
    setCheckIn(null);
    setCheckout(null);
    broadcastDatesChange(null, null);
  };

  const nights = checkIn && checkout ? countNights(checkIn, checkout) : null;
  const dateRange = checkIn && checkout
    ? `${formatShortDate(checkIn)} - ${formatShortDate(checkout)}`
    : "Add your travel dates";

  return (
    <section className="detail-section date-calendar-section" aria-labelledby="calendar-heading">
      <div className="calendar-top-rule" />
      <h2 id="calendar-heading">{nights ? `${nights} nights in Candolim` : "Select your dates"}</h2>
      <p className="calendar-date-range">{dateRange}</p>
      <div className="calendar-navigation">
        <button
          className="calendar-arrow calendar-arrow-previous"
          type="button"
          aria-label="Show previous month"
          onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1))}
        >
          <ChevronLeft size={19} aria-hidden="true" />
        </button>
        <div className="calendar-months">
          <MonthCalendar month={visibleMonth} checkIn={checkIn} checkout={checkout} onSelect={selectDate} />
          <MonthCalendar
            month={new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1)}
            checkIn={checkIn}
            checkout={checkout}
            onSelect={selectDate}
          />
        </div>
        <button
          className="calendar-arrow calendar-arrow-next"
          type="button"
          aria-label="Show next month"
          onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1))}
        >
          <ChevronRight size={19} aria-hidden="true" />
        </button>
      </div>
      <div className="calendar-footer">
        <button className="calendar-display-button" type="button" aria-label="Change calendar display">
          <CalendarDays size={18} aria-hidden="true" />
        </button>
        <button className="calendar-clear-button" type="button" onClick={clearDates}>Clear dates</button>
      </div>
      <div className="calendar-bottom-rule" />
    </section>
  );
}

