import Link from "next/link";
import Image from "next/image";
import { Globe2, Menu, Search, UserRound } from "lucide-react";
import { listingMedia } from "@/data/property";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner page-container">
        <Link className="brand" href="/" aria-label="Airbnb home">
          <svg aria-hidden="true" viewBox="0 0 32 32" className="brand-mark">
            <path d="M16 3.1c-1.2 0-2.2.8-3.1 2.5L4.3 22.2c-2 3.8.3 6.7 3.8 6.7 2.5 0 5-1.5 7.9-5.2 2.9 3.7 5.4 5.2 7.9 5.2 3.5 0 5.8-2.9 3.8-6.7L19.1 5.6C18.2 3.9 17.2 3.1 16 3.1Zm0 16.9c-1.7-2.2-3.2-4.4-4.2-6.4l3.5-6.7c.3-.5.5-.7.7-.7s.5.2.7.7l3.5 6.7c-1 2-2.5 4.2-4.2 6.4Zm-7.8 5.7c-1.4 0-1.7-1.1-.9-2.7l3-5.7c1.1 1.8 2.5 3.8 4.1 5.8-2.3 2-4.4 2.6-6.2 2.6Zm15.6 0c-1.8 0-3.9-.6-6.2-2.6 1.6-2 3-4 4.1-5.8l3 5.7c.8 1.6.5 2.7-.9 2.7Z" />
          </svg>
          <span>airbnb</span>
        </Link>
        <form className="search-pill" role="search" action="#listing">
          <button className="search-segment" type="button" aria-label="Choose a destination">
            <Image className="search-destination-icon" src={listingMedia.searchHouse} alt="" width={24} height={24} aria-hidden="true" />
            <span>Anywhere</span>
          </button>
          <span className="search-divider" aria-hidden="true" />
          <button className="search-segment" type="button" aria-label="Choose travel dates">
            <span>Anytime</span>
          </button>
          <span className="search-divider" aria-hidden="true" />
          <button className="search-segment search-guests" type="button" aria-label="Add guests">
            <span>Add guests</span>
          </button>
          <button className="search-submit" type="submit" aria-label="Search listings">
            <Search size={17} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </form>
        <div className="header-actions">
          <a className="host-link" href="#host">Become a host</a>
          <button className="icon-button globe-button" type="button" aria-label="Choose language and region">
            <Globe2 size={19} strokeWidth={1.8} />
          </button>
          <button className="account-menu" type="button" aria-label="Open account menu">
            <Menu size={18} strokeWidth={2} />
            <span className="account-avatar"><UserRound size={19} strokeWidth={1.7} /></span>
          </button>
          <button className="mobile-search" type="button" aria-label="Search stays"><Search size={18} /></button>
        </div>
      </div>
    </header>
  );
}