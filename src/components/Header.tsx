"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Globe2,
  Menu,
  Search,
  X,
  Check,
  MapPin,
  Calendar,
  Users,
  Minus,
  Plus,
  CheckCircle2,
  AlertCircle,
  Info,
  LogOut,
  UserCheck,
  Sparkles,
  Heart,
  Briefcase,
  Phone,
  Lock,
  Mail,
  User as UserIcon,
  Trash2,
} from "lucide-react";
import { listingMedia } from "@/data/property";
import { getStoredTrips, cancelTrip, getStoredWishlist, toggleWishlistItem, type TripItem, type WishlistItem } from "@/utils/userStore";

const popularDestinations = [
  { id: "candolim", name: "Candolim, Goa", description: "Current Listing · Luxury Condos & Jacuzzi" },
  { id: "calangute", name: "Calangute, North Goa", description: "Plunge Pool Villas & Nightlife" },
  { id: "baga", name: "Baga, Goa", description: "Beachfront Studios & Sunset Views" },
  { id: "mumbai", name: "Mumbai, Maharashtra", description: "Seaside Apartments & City Views" },
  { id: "jaipur", name: "Jaipur, Rajasthan", description: "Heritage Palaces & Courtyard Stays" },
];

interface UserAccount {
  name: string;
  email: string;
  phone: string;
  password: string;
}

// Registered accounts array
const initialRegisteredUsers: UserAccount[] = [];

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langModalOpen, setLangModalOpen] = useState(false);

  // Authentication State
  const [registeredUsers, setRegisteredUsers] = useState<UserAccount[]>(initialRegisteredUsers);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");

  // Form Fields
  const [authIdentifier, setAuthIdentifier] = useState(""); // Email or Phone for Login
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authConfirmPassword, setAuthConfirmPassword] = useState("");

  // Language & Currency State
  const [activeTab, setActiveTab] = useState<"lang" | "currency">("lang");
  const [selectedLang, setSelectedLang] = useState("English (US)");
  const [selectedCurrency, setSelectedCurrency] = useState("INR – ₹");

  // Search Pill State
  const [searchModalTab, setSearchModalTab] = useState<"destination" | "dates" | "guests" | null>(null);
  const [selectedDestination, setSelectedDestination] = useState("Anywhere");
  const [destQuery, setDestQuery] = useState("");
  const [selectedDatesText, setSelectedDatesText] = useState("Anytime");
  const [searchGuests, setSearchGuests] = useState({ adults: 2, children: 0, infants: 0, pets: 0 });

  // Sweet Alert Toast State
  const [alertState, setAlertState] = useState<{
    open: boolean;
    title: string;
    message: string;
    type?: "success" | "warning" | "info";
  } | null>(null);

  // My Trips & Wishlist Modals state
  const [tripsModalOpen, setTripsModalOpen] = useState(false);
  const [wishlistModalOpen, setWishlistModalOpen] = useState(false);
  const [userTrips, setUserTrips] = useState<TripItem[]>([]);
  const [userWishlist, setUserWishlist] = useState<WishlistItem[]>([]);

  const menuRef = useRef<HTMLDivElement>(null);

  const totalGuests = searchGuests.adults + searchGuests.children;

  useEffect(() => {
    setMounted(true);
    setUserTrips(getStoredTrips());
    setUserWishlist(getStoredWishlist());

    function handleTripsUpdated() {
      setUserTrips(getStoredTrips());
    }
    function handleWishlistUpdated() {
      setUserWishlist(getStoredWishlist());
    }

    window.addEventListener("airbnb:trips-updated", handleTripsUpdated);
    window.addEventListener("airbnb:wishlist-updated", handleWishlistUpdated);

    return () => {
      window.removeEventListener("airbnb:trips-updated", handleTripsUpdated);
      window.removeEventListener("airbnb:wishlist-updated", handleWishlistUpdated);
    };
  }, []);

  // Lock body scroll when any modal is open
  useEffect(() => {
    if (langModalOpen || authModalOpen || searchModalTab || tripsModalOpen || wishlistModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [langModalOpen, authModalOpen, searchModalTab, tripsModalOpen, wishlistModalOpen]);

  // Auto-dismiss top-right toast alert after 4 seconds
  useEffect(() => {
    if (alertState?.open) {
      const timer = setTimeout(() => {
        setAlertState(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [alertState]);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Listen to Escape key to close modals
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLangModalOpen(false);
        setAuthModalOpen(false);
        setSearchModalTab(null);
        setAlertState(null);
        setTripsModalOpen(false);
        setWishlistModalOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Reset form inputs when switching mode
  const switchAuthMode = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setAuthIdentifier("");
    setAuthName("");
    setAuthEmail("");
    setAuthPhone("");
    setAuthPassword("");
    setAuthConfirmPassword("");
  };

  // Auth Form Handlers
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (authMode === "signup") {
      // 1. Password Confirmation Check
      if (authPassword !== authConfirmPassword) {
        setAlertState({
          open: true,
          type: "warning",
          title: "Passwords Do Not Match ⚠️",
          message: "Please make sure your Password and Confirm Password match exactly.",
        });
        return;
      }

      const cleanEmail = authEmail.trim().toLowerCase();
      const cleanPhone = authPhone.trim();

      // 2. Check existing email or phone
      const existingUser = registeredUsers.find(
        (u) => u.email.toLowerCase() === cleanEmail || u.phone === cleanPhone
      );

      if (existingUser) {
        setAlertState({
          open: true,
          type: "warning",
          title: "Account Already Exists ⚠️",
          message: "An account with this email address or phone number already exists. Please log in instead.",
        });
        return;
      }

      // 3. Register New Account
      const newUser: UserAccount = {
        name: authName.trim() || "Airbnb Guest",
        email: cleanEmail,
        phone: cleanPhone,
        password: authPassword,
      };

      setRegisteredUsers((prev) => [...prev, newUser]);
      setCurrentUser({ name: newUser.name, email: newUser.email });
      setAuthModalOpen(false);
      switchAuthMode("login");

      setAlertState({
        open: true,
        type: "success",
        title: "Account Created & Logged In! 🎉",
        message: `Welcome to Airbnb, ${newUser.name}! Your account has been registered and you are now logged in.`,
      });
    } else {
      // LOG IN MODE
      const cleanIdentifier = authIdentifier.trim().toLowerCase();

      // Find user by Email or Phone number
      const matchedUser = registeredUsers.find(
        (u) => u.email.toLowerCase() === cleanIdentifier || u.phone.trim() === cleanIdentifier
      );

      if (!matchedUser) {
        setAlertState({
          open: true,
          type: "warning",
          title: "Account Not Found ⚠️",
          message: "No account found with this email or phone number. Please check your credentials or create an account.",
        });
        return;
      }

      if (matchedUser.password !== authPassword) {
        setAlertState({
          open: true,
          type: "warning",
          title: "Incorrect Password ⚠️",
          message: "The password you entered is incorrect. Please try again.",
        });
        return;
      }

      // Successful Login
      setCurrentUser({ name: matchedUser.name, email: matchedUser.email });
      setAuthModalOpen(false);
      switchAuthMode("login");

      setAlertState({
        open: true,
        type: "success",
        title: "Logged In Successfully! 🎉",
        message: `Welcome back, ${matchedUser.name}! You are now logged in to your Airbnb account.`,
      });
    }
  };

  const handleLogout = () => {
    const prevName = currentUser?.name || "User";
    setCurrentUser(null);
    setMenuOpen(false);

    setAlertState({
      open: true,
      type: "info",
      title: "Logged Out Successfully 👋",
      message: `Goodbye ${prevName}, you have been safely logged out of your Airbnb account. See you again soon!`,
    });
  };

  const updateSearchGuest = (type: keyof typeof searchGuests, delta: number) => {
    setSearchGuests((prev) => {
      const val = prev[type];
      if (delta < 0) {
        if (type === "adults" && val <= 1) return prev;
        if (val <= 0) return prev;
      }
      return { ...prev, [type]: Math.max(0, val + delta) };
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchModalTab(null);

    const guestText = totalGuests > 0 ? `${totalGuests} Guest${totalGuests > 1 ? "s" : ""}` : "2 Guests";
    const destText = selectedDestination !== "Anywhere" ? selectedDestination : "Candolim, Goa";
    const datesText = selectedDatesText !== "Anytime" ? selectedDatesText : "Anytime";

    setAlertState({
      open: true,
      type: "success",
      title: "Search Results Updated 🔍",
      message: `Showing top luxury stays in ${destText} for ${datesText} (${guestText}).`,
    });

    // Reset search entries back to default so the user can easily search for another stay
    setSelectedDestination("Anywhere");
    setSelectedDatesText("Anytime");
    setSearchGuests({ adults: 0, children: 0, infants: 0, pets: 0 });
    setDestQuery("");
  };

  const filteredDestinations = popularDestinations.filter(
    (d) => d.name.toLowerCase().includes(destQuery.toLowerCase()) || d.description.toLowerCase().includes(destQuery.toLowerCase())
  );

  return (
    <header className="site-header">
      <div className="header-inner page-container">
        {/* BRAND LOGO */}
        <Link
          className="brand"
          href="/"
          aria-label="Airbnb home"
          onClick={(e) => {
            e.preventDefault();
            window.location.href = "/";
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="329.775 439.999 320.426 100.002"
            className="brand-logo-svg"
            aria-hidden="true"
          >
            <path
              fill="#ff385c"
              d="M498.65 465.125c0 3.604-2.904 6.506-6.508 6.506s-6.506-2.902-6.506-6.506 2.803-6.506 6.506-6.506c3.706.1 6.508 3.003 6.508 6.506zm-26.828 13.114v1.602s-3.102-4.006-9.709-4.006c-10.91 0-19.42 8.309-19.42 19.82 0 11.412 8.41 19.82 19.42 19.82 6.707 0 9.709-4.104 9.709-4.104v1.701c0 .801.602 1.4 1.402 1.4h8.107v-37.639h-8.107c-.8.003-1.402.705-1.402 1.406zm0 24.123c-1.5 2.203-4.504 4.105-8.107 4.105-6.406 0-11.312-4.004-11.312-10.812 0-6.807 4.906-10.811 11.312-10.811 3.504 0 6.707 2.002 8.107 4.104v13.414zm15.516-25.526h9.609v37.639h-9.609v-37.639zm143.545-1.002c-6.607 0-9.711 4.006-9.711 4.006v-21.121h-9.609v55.756h8.109c.801 0 1.4-.701 1.4-1.402v-1.701s3.104 4.104 9.709 4.104c10.912 0 19.42-8.406 19.42-19.818s-8.508-19.824-19.318-19.824zm-1.602 30.532c-3.705 0-6.607-1.9-8.109-4.104v-13.414c1.502-2.002 4.705-4.104 8.109-4.104 6.406 0 11.311 4.004 11.311 10.811s-4.904 10.811-11.311 10.811zm-22.722-14.213v22.422h-9.611v-21.322c0-6.205-2.002-8.709-7.404-8.709-2.902 0-5.906 1.502-7.811 3.705v26.227h-9.607v-37.639h7.605c.801 0 1.402.701 1.402 1.402v1.602c2.803-2.904 6.506-4.006 10.209-4.006 4.205 0 7.709 1.203 10.512 3.605 3.402 2.803 4.705 6.406 4.705 12.713zm-57.76-16.319c-6.605 0-9.709 4.006-9.709 4.006v-21.121h-9.609v55.756h8.107c.801 0 1.402-.701 1.402-1.402v-1.701s3.104 4.104 9.709 4.104c10.912 0 19.42-8.406 19.42-19.818.1-11.413-8.408-19.824-19.32-19.824zm-1.602 30.532c-3.703 0-6.605-1.9-8.107-4.104v-13.414c1.502-2.002 4.705-4.104 8.107-4.104 6.408 0 11.312 4.004 11.312 10.811s-4.904 10.811-11.312 10.811zm-26.025-30.532c2.902 0 4.404.502 4.404.502v8.908s-8.008-2.703-13.012 3.004v26.326h-9.611v-37.738h8.109c.801 0 1.4.701 1.4 1.402v1.602c1.804-2.103 5.708-4.006 8.71-4.006zm-99.799 35.237c-.5-1.201-1.001-2.502-1.501-3.604-.802-1.801-1.603-3.504-2.302-5.105l-.1-.1c-6.908-15.016-14.314-30.23-22.123-45.244l-.3-.602a196.953 196.953 0 0 1-2.401-4.705c-1.002-1.803-2.002-3.703-3.604-5.506-3.203-4.004-7.808-6.207-12.712-6.207-5.006 0-9.51 2.203-12.812 6.006-1.502 1.801-2.604 3.703-3.604 5.506a217.271 217.271 0 0 1-2.401 4.705l-.301.602c-7.708 15.014-15.215 30.229-22.122 45.244l-.101.199c-.7 1.604-1.502 3.305-2.303 5.105-.5 1.102-1 2.303-1.5 3.604-1.302 3.703-1.703 7.207-1.201 10.812 1.101 7.508 6.105 13.812 13.013 16.617 2.603 1.102 5.306 1.602 8.108 1.602.801 0 1.801-.1 2.603-.201 3.304-.4 6.707-1.5 10.011-3.402 4.104-2.303 8.008-5.605 12.412-10.41 4.404 4.805 8.408 8.107 12.412 10.41 3.305 1.902 6.707 3.002 10.01 3.402.801.102 1.803.201 2.604.201 2.803 0 5.605-.5 8.107-1.602 7.008-2.805 11.912-9.209 13.014-16.617.795-3.503.395-7.005-.906-10.71zm-45.144 5.205c-5.406-6.807-8.91-13.213-10.11-18.617-.5-2.303-.601-4.305-.3-6.107.199-1.602.801-3.004 1.602-4.205 1.902-2.701 5.105-4.404 8.809-4.404 3.705 0 7.008 1.602 8.81 4.404.801 1.201 1.401 2.604 1.603 4.205.299 1.803.199 3.904-.301 6.107-1.205 5.304-4.709 11.711-10.113 18.617zm39.938 4.705c-.7 5.205-4.204 9.711-9.108 11.713-2.402 1-5.006 1.301-7.607 1-2.502-.301-5.006-1.102-7.607-2.602-3.604-2.004-7.207-5.105-11.412-9.711 6.606-8.107 10.61-15.516 12.112-22.121.701-3.104.802-5.906.5-8.51-.399-2.502-1.301-4.805-2.702-6.807-3.105-4.506-8.311-7.107-14.115-7.107s-11.01 2.703-14.113 7.107c-1.401 2.002-2.303 4.305-2.703 6.807-.4 2.604-.301 5.506.5 8.51 1.501 6.605 5.605 14.113 12.111 22.221-4.104 4.605-7.808 7.709-11.412 9.711-2.603 1.502-5.104 2.303-7.606 2.602-2.702.301-5.306-.1-7.608-1-4.904-2.002-8.408-6.508-9.108-11.713-.3-2.502-.101-5.004.901-7.807.299-1.002.801-2.002 1.301-3.203.701-1.602 1.5-3.305 2.302-5.006l.101-.199c6.906-14.916 14.313-30.131 22.021-44.945l.3-.602c.802-1.5 1.603-3.102 2.403-4.604.801-1.602 1.701-3.104 2.803-4.406 2.102-2.4 4.904-3.703 8.008-3.703s5.906 1.303 8.008 3.703c1.102 1.305 2.002 2.807 2.803 4.406.802 1.502 1.603 3.104 2.402 4.604l.301.602a1325.424 1325.424 0 0 1 21.922 45.045v.1c.802 1.604 1.502 3.404 2.303 5.008.5 1.199 1.001 2.199 1.301 3.201.799 2.6 1.099 5.104.698 7.706z"
            />
          </svg>
        </Link>

        {/* SEARCH PILL BAR */}
        <form className="search-pill" role="search" onSubmit={handleSearchSubmit}>
          {/* 1. ANYWHERE / DESTINATION BUTTON */}
          <button
            className="search-segment search-location"
            type="button"
            onClick={() => setSearchModalTab("destination")}
            aria-label="Choose a destination"
            title="Search destination"
          >
            <Image className="search-destination-icon" src={listingMedia.searchHouse} alt="" width={50} height={50} aria-hidden="true" />
            <span style={{ fontWeight: selectedDestination !== "Anywhere" ? 700 : 600 }}>
              {selectedDestination}
            </span>
          </button>

          <span className="search-divider" aria-hidden="true" />

          {/* 2. ANYTIME / DATES BUTTON */}
          <button
            className="search-segment"
            type="button"
            onClick={() => setSearchModalTab("dates")}
            aria-label="Choose travel dates"
            title="Select stay dates"
          >
            <span style={{ fontWeight: selectedDatesText !== "Anytime" ? 700 : 600 }}>
              {selectedDatesText}
            </span>
          </button>

          <span className="search-divider" aria-hidden="true" />

          {/* 3. ADD GUESTS BUTTON */}
          <button
            className="search-segment search-guests"
            type="button"
            onClick={() => setSearchModalTab("guests")}
            aria-label="Add guests"
            title="Select guest count"
          >
            <span style={{ color: totalGuests > 0 ? "#222222" : "#717171", fontWeight: totalGuests > 0 ? 600 : 400 }}>
              {totalGuests > 0
                ? `${totalGuests} guest${totalGuests > 1 ? "s" : ""}${searchGuests.pets > 0 ? `, ${searchGuests.pets} pet` : ""}`
                : "Add guests"}
            </span>
          </button>

          {/* 4. RED SEARCH SUBMIT BUTTON */}
          <button
            className="search-submit"
            type="submit"
            aria-label="Search listings"
            title="Search Airbnb listings"
          >
            <Search size={15} strokeWidth={2.6} aria-hidden="true" />
          </button>
        </form>

        {/* HEADER RIGHT ACTIONS */}
        <div className="header-actions" ref={menuRef}>
          <a className="host-link" href="#host">Become a host</a>
          <button
            className="globe-button"
            type="button"
            onClick={() => setLangModalOpen(true)}
            aria-label="Choose language and currency"
          >
            <svg
              viewBox="0 0 16 16"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              role="presentation"
              focusable="false"
              style={{
                display: "block",
                height: "16px",
                width: "16px",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.4",
                overflow: "visible",
              }}
            >
              <circle cx="8" cy="8" r="6.75" />
              <line x1="1.25" y1="8" x2="14.75" y2="8" />
              <path d="M8 1.25a11.25 11.25 0 0 0 0 13.5" />
              <path d="M8 1.25a11.25 11.25 0 0 1 0 13.5" />
            </svg>
          </button>
          
          <div style={{ position: "relative" }}>
            {/* MENU BUTTON (Shows avatar initial when logged in) */}
            <button
              className={currentUser ? "account-menu" : `menu-button${menuOpen ? " is-active" : ""}`}
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Open navigation menu"
            >
              <Menu size={18} strokeWidth={2} />
              {currentUser && (
                <span className="account-avatar" style={{ background: "#ff385c", color: "#fff", fontWeight: 700 }}>
                  {currentUser.name.charAt(0).toUpperCase()}
                </span>
              )}
            </button>

            {/* INTERACTIVE MENU DROPDOWN */}
            {menuOpen && (
              <div className="header-menu-dropdown">
                {currentUser ? (
                  <>
                    <div style={{ padding: "10px 18px 8px", borderBottom: "1px solid #ebebeb" }}>
                      <strong style={{ display: "block", fontSize: "14px", color: "#222" }}>{currentUser.name}</strong>
                      <span style={{ fontSize: "12px", color: "#717171" }}>{currentUser.email}</span>
                    </div>
                    <button
                      type="button"
                      className="dropdown-item primary-item"
                      onClick={() => {
                        setMenuOpen(false);
                        setTripsModalOpen(true);
                      }}
                    >
                      <Briefcase size={15} style={{ display: "inline", marginRight: "8px" }} />
                      My Trips &amp; Reservations ({userTrips.length})
                    </button>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setMenuOpen(false);
                        setWishlistModalOpen(true);
                      }}
                    >
                      <Heart size={15} style={{ display: "inline", marginRight: "8px" }} />
                      Wishlists ({userWishlist.length})
                    </button>
                    <div className="dropdown-divider" />
                    <a className="dropdown-item" href="#host" onClick={() => setMenuOpen(false)}>
                      Airbnb your home
                    </a>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setMenuOpen(false);
                        setLangModalOpen(true);
                      }}
                    >
                      Language &amp; currency ({selectedCurrency.split(" ")[0]})
                    </button>
                    <div className="dropdown-divider" />
                    <button
                      type="button"
                      className="dropdown-item"
                      style={{ color: "#e31c5f", fontWeight: 600 }}
                      onClick={handleLogout}
                    >
                      <LogOut size={15} style={{ display: "inline", marginRight: "8px" }} />
                      Log out
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="dropdown-item primary-item"
                      onClick={() => {
                        setMenuOpen(false);
                        setTripsModalOpen(true);
                      }}
                    >
                      <Briefcase size={15} style={{ display: "inline", marginRight: "8px" }} />
                      My Trips &amp; Reservations ({userTrips.length})
                    </button>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setMenuOpen(false);
                        setWishlistModalOpen(true);
                      }}
                    >
                      <Heart size={15} style={{ display: "inline", marginRight: "8px" }} />
                      Wishlists ({userWishlist.length})
                    </button>
                    <div className="dropdown-divider" />
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setMenuOpen(false);
                        switchAuthMode("signup");
                        setAuthModalOpen(true);
                      }}
                    >
                      Sign up
                    </button>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setMenuOpen(false);
                        switchAuthMode("login");
                        setAuthModalOpen(true);
                      }}
                    >
                      Log in
                    </button>
                    <div className="dropdown-divider" />
                    <a className="dropdown-item" href="#host" onClick={() => setMenuOpen(false)}>
                      Airbnb your home
                    </a>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setMenuOpen(false);
                        setLangModalOpen(true);
                      }}
                    >
                      Language &amp; currency ({selectedCurrency.split(" ")[0]})
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- SEARCH PILL MODALS --- */}

      {/* 1. DESTINATION SEARCH MODAL */}
      {mounted && searchModalTab === "destination" && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setSearchModalTab(null)}>
          <div className="map-search-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row" style={{ marginBottom: "16px", paddingBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <MapPin size={22} color="#ff385c" />
                <h2 style={{ fontSize: "19px", margin: 0, fontWeight: 700 }}>Search Destination</h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSearchModalTab(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="search-poi-input-row">
              <Search size={18} className="search-poi-icon" />
              <input
                className="search-poi-input"
                type="text"
                value={destQuery}
                onChange={(e) => setDestQuery(e.target.value)}
                placeholder="Search city, region, or landmark..."
                autoFocus
              />
            </div>

            <div className="quick-questions-label" style={{ marginTop: "4px" }}>Popular destinations in India:</div>
            <div className="poi-list-container">
              <div
                className={`poi-item-card${selectedDestination === "Anywhere" ? " active" : ""}`}
                onClick={() => {
                  setSelectedDestination("Anywhere");
                  setSearchModalTab("dates");
                }}
              >
                <div className="poi-item-info">
                  <strong>I&apos;m flexible (Search Anywhere)</strong>
                  <span>Explore stays across all destinations</span>
                </div>
                <span className="poi-distance-badge">Global</span>
              </div>

              {filteredDestinations.map((d) => (
                <div
                  key={d.id}
                  className={`poi-item-card${selectedDestination === d.name ? " active" : ""}`}
                  onClick={() => {
                    setSelectedDestination(d.name);
                    setSearchModalTab("dates");
                  }}
                >
                  <div className="poi-item-info">
                    <strong>{d.name}</strong>
                    <span>{d.description}</span>
                  </div>
                  <span className="poi-distance-badge">Popular</span>
                </div>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* 2. DATES SELECTION MODAL */}
      {mounted && searchModalTab === "dates" && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setSearchModalTab(null)}>
          <div className="airbnb-modal-card" style={{ width: "min(100% - 32px, 520px)", padding: "26px" }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row" style={{ marginBottom: "16px", paddingBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Calendar size={22} color="#ff385c" />
                <h2 style={{ fontSize: "19px", margin: 0, fontWeight: 700 }}>Select Stay Dates</h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSearchModalTab(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="quick-questions-strip" style={{ marginBottom: "20px" }}>
              {[
                { label: "14–19 Oct 2026 (5 nights)", val: "14–19 Oct 2026" },
                { label: "Any weekend", val: "Weekend stay" },
                { label: "Next week", val: "Next week" },
                { label: "Flexible anytime", val: "Anytime" },
              ].map((item) => (
                <button
                  type="button"
                  key={item.label}
                  className={`quick-question-chip${selectedDatesText === item.val ? " selected" : ""}`}
                  onClick={() => {
                    setSelectedDatesText(item.val);
                    setSearchModalTab("guests");
                  }}
                  style={{
                    borderColor: selectedDatesText === item.val ? "#222" : "#ddd",
                    background: selectedDatesText === item.val ? "#222" : "#fff",
                    color: selectedDatesText === item.val ? "#fff" : "#222",
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="date-picker-month-title">October 2026</div>
            <div className="date-picker-grid" style={{ marginBottom: "16px" }}>
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                <span key={i} className="day-header">{d}</span>
              ))}
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={`empty-${i}`} />
              ))}
              {Array.from({ length: 31 }).map((_, i) => {
                const day = i + 1;
                const isSelected = day >= 14 && day <= 19;
                return (
                  <button
                    key={day}
                    type="button"
                    className={`date-cell${isSelected ? " is-checkin" : ""}`}
                    onClick={() => {
                      setSelectedDatesText(`${day} Oct 2026`);
                      setSearchModalTab("guests");
                    }}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="modal-footer-row" style={{ marginTop: "16px" }}>
              <button
                className="airbnb-btn-primary full-width"
                type="button"
                onClick={() => setSearchModalTab("guests")}
              >
                Apply Dates &amp; Next
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* 3. GUESTS SELECTION MODAL */}
      {mounted && searchModalTab === "guests" && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setSearchModalTab(null)}>
          <div className="airbnb-modal-card" style={{ width: "min(100% - 32px, 480px)", padding: "26px" }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row" style={{ marginBottom: "16px", paddingBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Users size={22} color="#ff385c" />
                <h2 style={{ fontSize: "19px", margin: 0, fontWeight: 700 }}>Who&apos;s coming?</h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSearchModalTab(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="guest-picker-dropdown" style={{ position: "static", boxShadow: "none", border: 0, padding: 0 }}>
              <div className="guest-row">
                <div><strong>Adults</strong><span>Age 13+</span></div>
                <div className="counter-controls">
                  <button type="button" onClick={() => updateSearchGuest("adults", -1)} disabled={searchGuests.adults <= 1} aria-label="Decrease adults"><Minus size={14} /></button>
                  <span>{searchGuests.adults}</span>
                  <button type="button" onClick={() => updateSearchGuest("adults", 1)} aria-label="Increase adults"><Plus size={14} /></button>
                </div>
              </div>
              <div className="guest-row">
                <div><strong>Children</strong><span>Ages 2–12</span></div>
                <div className="counter-controls">
                  <button type="button" onClick={() => updateSearchGuest("children", -1)} disabled={searchGuests.children <= 0} aria-label="Decrease children"><Minus size={14} /></button>
                  <span>{searchGuests.children}</span>
                  <button type="button" onClick={() => updateSearchGuest("children", 1)} aria-label="Increase children"><Plus size={14} /></button>
                </div>
              </div>
              <div className="guest-row">
                <div><strong>Infants</strong><span>Under 2</span></div>
                <div className="counter-controls">
                  <button type="button" onClick={() => updateSearchGuest("infants", -1)} disabled={searchGuests.infants <= 0} aria-label="Decrease infants"><Minus size={14} /></button>
                  <span>{searchGuests.infants}</span>
                  <button type="button" onClick={() => updateSearchGuest("infants", 1)} aria-label="Increase infants"><Plus size={14} /></button>
                </div>
              </div>
              <div className="guest-row">
                <div><strong>Pets</strong><span>Service animals welcome</span></div>
                <div className="counter-controls">
                  <button type="button" onClick={() => updateSearchGuest("pets", -1)} disabled={searchGuests.pets <= 0} aria-label="Decrease pets"><Minus size={14} /></button>
                  <span>{searchGuests.pets}</span>
                  <button type="button" onClick={() => updateSearchGuest("pets", 1)} aria-label="Increase pets"><Plus size={14} /></button>
                </div>
              </div>
            </div>

            <div className="modal-footer-row" style={{ marginTop: "24px" }}>
              <button
                className="airbnb-btn-primary full-width"
                type="button"
                onClick={handleSearchSubmit}
              >
                Search Listings
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* 4. LANGUAGE & CURRENCY MODAL */}
      {mounted && langModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setLangModalOpen(false)}>
          <div className="airbnb-modal-card lang-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row">
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setLangModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>
            <div className="lang-modal-tabs">
              <button
                type="button"
                className={`tab-btn${activeTab === "lang" ? " active" : ""}`}
                onClick={() => setActiveTab("lang")}
              >
                Language and region
              </button>
              <button
                type="button"
                className={`tab-btn${activeTab === "currency" ? " active" : ""}`}
                onClick={() => setActiveTab("currency")}
              >
                Currency
              </button>
            </div>

            {activeTab === "lang" ? (
              <div className="lang-grid">
                {[
                  { name: "English (US)", region: "United States" },
                  { name: "English (UK)", region: "United Kingdom" },
                  { name: "Hindi (हिन्दी)", region: "India" },
                  { name: "Español", region: "España" },
                  { name: "Français", region: "France" },
                  { name: "Deutsch", region: "Deutschland" },
                  { name: "Japanese (日本語)", region: "Japan" },
                  { name: "Portuguese", region: "Brasil" },
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    className={`lang-option${selectedLang === item.name ? " selected" : ""}`}
                    onClick={() => {
                      setSelectedLang(item.name);
                      setLangModalOpen(false);
                    }}
                  >
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.region}</span>
                    </div>
                    {selectedLang === item.name && <Check size={16} color="#ff385c" />}
                  </button>
                ))}
              </div>
            ) : (
              <div className="lang-grid">
                {[
                  { code: "INR – ₹", name: "Indian Rupee" },
                  { code: "USD – $", name: "United States Dollar" },
                  { code: "EUR – €", name: "Euro" },
                  { code: "GBP – £", name: "British Pound" },
                  { code: "AED – 🇦🇪", name: "Emirati Dirham" },
                  { code: "AUD – $", name: "Australian Dollar" },
                ].map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    className={`lang-option${selectedCurrency === item.code ? " selected" : ""}`}
                    onClick={() => {
                      setSelectedCurrency(item.code);
                      setLangModalOpen(false);
                    }}
                  >
                    <div>
                      <strong>{item.code}</strong>
                      <span>{item.name}</span>
                    </div>
                    {selectedCurrency === item.code && <Check size={16} color="#ff385c" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>,
        document.body
      )}

      {/* 5. AUTH (LOG IN / SIGN UP) MODAL */}
      {mounted && authModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setAuthModalOpen(false)}>
          <div className="airbnb-modal-card auth-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row">
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setAuthModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
              <h2>{authMode === "signup" ? "Create an account" : "Log in to Airbnb"}</h2>
            </div>

              <form onSubmit={handleAuthSubmit} className="auth-form-content">
                <h3>Welcome to Airbnb</h3>
                <p style={{ margin: "0 0 20px", fontSize: "14px", color: "#717171" }}>
                  {authMode === "signup"
                    ? "Enter your details below to create your account."
                    : "Enter your registered email address or phone number to log in."}
                </p>

              {/* LOG IN MODE INPUTS */}
              {authMode === "login" && (
                <>
                  <div className="form-group" style={{ position: "relative" }}>
                    <input
                      type="text"
                      placeholder="Email address or Phone number"
                      value={authIdentifier}
                      onChange={(e) => setAuthIdentifier(e.target.value)}
                      className="airbnb-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="password"
                      placeholder="Password"
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      className="airbnb-input"
                      required
                    />
                  </div>
                </>
              )}

              {/* SIGN UP MODE INPUTS */}
              {authMode === "signup" && (
                <>
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder="Full name"
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      className="airbnb-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      placeholder="Email address"
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      className="airbnb-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="tel"
                      placeholder="Phone number (e.g. 9876543210)"
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value)}
                      className="airbnb-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="password"
                      placeholder="Password"
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      className="airbnb-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="password"
                      placeholder="Confirm password"
                      value={authConfirmPassword}
                      onChange={(e) => setAuthConfirmPassword(e.target.value)}
                      className="airbnb-input"
                      required
                    />
                  </div>
                </>
              )}

              <button type="submit" className="airbnb-btn-primary full-width" style={{ marginTop: "8px" }}>
                {authMode === "signup" ? "Create Account & Log In" : "Log In"}
              </button>

              <div className="auth-switch-note">
                {authMode === "signup" ? (
                  <span>
                    Already have an account?{" "}
                    <button type="button" onClick={() => switchAuthMode("login")}>
                      Log in
                    </button>
                  </span>
                ) : (
                  <span>
                    Don&apos;t have an account?{" "}
                    <button type="button" onClick={() => switchAuthMode("signup")}>
                      Sign up
                    </button>
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* 6. SWEET ALERT TOP-RIGHT TOAST NOTIFICATION */}
      {mounted && alertState?.open && createPortal(
        <div className="airbnb-top-right-toast-container">
          <div className="airbnb-top-right-toast" onClick={(e) => e.stopPropagation()}>
            <div
              className="toast-icon-wrapper"
              style={{
                background: alertState.type === "warning" ? "#fff0f3" : alertState.type === "info" ? "#e8f4fd" : "#e6f4ea",
              }}
            >
              {alertState.type === "warning" ? (
                <AlertCircle size={22} color="#e31c5f" strokeWidth={2} />
              ) : alertState.type === "info" ? (
                <Info size={22} color="#1769aa" strokeWidth={2} />
              ) : (
                <CheckCircle2 size={22} color="#137333" strokeWidth={2} />
              )}
            </div>
            <div className="toast-body-content">
              <h4>{alertState.title}</h4>
              <p>{alertState.message}</p>
            </div>
            <button
              type="button"
              className="toast-close-btn"
              onClick={() => setAlertState(null)}
              aria-label="Close notification"
            >
              <X size={16} />
            </button>
            <div className="toast-progress-bar" />
          </div>
        </div>,
        document.body
      )}

      {/* 7. MY TRIPS & RESERVATIONS MODAL */}
      {mounted && tripsModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setTripsModalOpen(false)}>
          <div className="things-to-know-modal-card" style={{ width: "min(100% - 32px, 680px)" }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row" style={{ marginBottom: "16px", paddingBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Briefcase size={22} color="#ff385c" />
                <h2 style={{ fontSize: "20px", margin: 0, fontWeight: 720 }}>My Trips &amp; Reservations</h2>
                <span className="poi-distance-badge" style={{ background: "#e6f4ea", color: "#137333" }}>
                  {userTrips.length} {userTrips.length === 1 ? "Trip" : "Trips"}
                </span>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setTripsModalOpen(false)}
                aria-label="Close trips modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="things-modal-body">
              {userTrips.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {userTrips.map((trip) => (
                    <div key={trip.id} className="poi-item-card" style={{ padding: "18px", alignItems: "flex-start" }}>
                      <div style={{ position: "relative", width: "110px", height: "100px", borderRadius: "12px", overflow: "hidden", flexShrink: 0 }}>
                        <Image src={trip.image} alt={trip.title} fill style={{ objectFit: "cover" }} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                          <strong style={{ fontSize: "15px", fontWeight: 700, color: "#222" }}>{trip.title}</strong>
                          <span className="step-badge" style={{ fontSize: "11px" }}>✓ {trip.status}</span>
                        </div>
                        <p style={{ margin: "2px 0 6px", fontSize: "13px", color: "#717171" }}>
                          {trip.location} · Host: {trip.host}
                        </p>
                        <p style={{ margin: "2px 0 6px", fontSize: "13px", color: "#222", fontWeight: 500 }}>
                          🗓 {trip.checkIn} – {trip.checkOut} ({trip.nights} {trip.nights === 1 ? "night" : "nights"}) · 👥 {trip.guests}
                        </p>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px", paddingTop: "8px", borderTop: "1px solid #eee" }}>
                          <span style={{ fontSize: "14px", fontWeight: 720, color: "#222" }}>Total: {trip.totalPrice}</span>
                          <button
                            type="button"
                            style={{ border: 0, background: "transparent", color: "#e31c5f", fontSize: "13px", fontWeight: 600, cursor: "pointer", textDecoration: "underline" }}
                            onClick={() => {
                              cancelTrip(trip.id);
                              setAlertState({
                                open: true,
                                type: "info",
                                title: "Reservation Cancelled",
                                message: `Your reservation for "${trip.title}" has been cancelled.`,
                              });
                            }}
                          >
                            Cancel Reservation
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "40px 16px", color: "#717171" }}>
                  <Briefcase size={48} color="#ccc" style={{ marginBottom: "12px" }} />
                  <h3 style={{ fontSize: "18px", color: "#222", margin: "0 0 6px" }}>No reserved trips yet</h3>
                  <p style={{ fontSize: "14px", margin: "0 0 16px" }}>Explore luxury stays in Candolim, Goa and book your next getaway!</p>
                  <button
                    type="button"
                    className="airbnb-btn-primary"
                    onClick={() => {
                      setTripsModalOpen(false);
                      const el = document.getElementById("reservation");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Explore Stays &amp; Reserve
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* 8. WISHLISTS MODAL */}
      {mounted && wishlistModalOpen && createPortal(
        <div className="airbnb-modal-backdrop" onClick={() => setWishlistModalOpen(false)}>
          <div className="things-to-know-modal-card" style={{ width: "min(100% - 32px, 720px)" }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row" style={{ marginBottom: "16px", paddingBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Heart size={22} color="#ff385c" fill="#ff385c" />
                <h2 style={{ fontSize: "20px", margin: 0, fontWeight: 720 }}>My Saved Wishlists</h2>
                <span className="poi-distance-badge" style={{ background: "#fff0f3", color: "#ff385c" }}>
                  {userWishlist.length} {userWishlist.length === 1 ? "Saved Stay" : "Saved Stays"}
                </span>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setWishlistModalOpen(false)}
                aria-label="Close wishlist modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="things-modal-body">
              {userWishlist.length > 0 ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
                  {userWishlist.map((item) => (
                    <div key={item.id} className="poi-item-card" style={{ flexDirection: "column", alignItems: "stretch", padding: "12px" }}>
                      <div style={{ position: "relative", width: "100%", height: "160px", borderRadius: "12px", overflow: "hidden", marginBottom: "8px" }}>
                        <Image src={item.image} alt={item.title} fill style={{ objectFit: "cover" }} />
                        <span className="map-zoom-badge" style={{ top: "8px", right: "8px" }}>{item.rating}</span>
                      </div>
                      <strong style={{ fontSize: "14px", fontWeight: 700, color: "#222", lineHeight: 1.35, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                        {item.title}
                      </strong>
                      <p style={{ margin: "4px 0", fontSize: "12px", color: "#717171" }}>{item.location}</p>
                      <strong style={{ fontSize: "14px", color: "#222", marginTop: "4px" }}>{item.price}</strong>
                      
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px", paddingTop: "8px", borderTop: "1px solid #eee" }}>
                        <button
                          type="button"
                          className="airbnb-btn-primary"
                          style={{ padding: "6px 14px", minHeight: "36px", fontSize: "12px", borderRadius: "8px" }}
                          onClick={() => {
                            setWishlistModalOpen(false);
                            const el = document.getElementById("reservation");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                        >
                          Reserve Stay
                        </button>
                        <button
                          type="button"
                          style={{ border: 0, background: "transparent", color: "#717171", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "12px" }}
                          onClick={() => {
                            toggleWishlistItem(item);
                            setAlertState({
                              open: true,
                              type: "info",
                              title: "Removed from Wishlist 💔",
                              message: `Removed "${item.title}" from your saved wishlist.`,
                            });
                          }}
                          title="Remove from wishlist"
                        >
                          <Trash2 size={14} color="#e31c5f" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "40px 16px", color: "#717171" }}>
                  <Heart size={48} color="#ccc" style={{ marginBottom: "12px" }} />
                  <h3 style={{ fontSize: "18px", color: "#222", margin: "0 0 6px" }}>Your wishlist is empty</h3>
                  <p style={{ fontSize: "14px", margin: "0 0 16px" }}>Tap the ♥ heart icon on any stay to save it for your next trip!</p>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}