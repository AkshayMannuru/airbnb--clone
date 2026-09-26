import Header from "@/components/Header";
import BookingCard from "@/components/BookingCard";
import GuestReviews from "@/components/GuestReviews";
import ListingBottomSections from "@/components/ListingBottomSections";
import ListingHeader from "@/components/ListingHeader";
import PropertyDetails from "@/components/PropertyDetails";
import PropertyGallery from "@/components/PropertyGallery";
import StickyListingBar from "@/components/StickyListingBar";
import { property } from "@/data/property";

export default function Home() {
  return (
    <>
      <Header />
      <StickyListingBar property={property} />

      <main className="page-container listing-page" id="listing">
        <ListingHeader property={property} />
        <PropertyGallery images={property.images} />
        <div className="listing-content-grid">
          <PropertyDetails property={property} />
          <BookingCard property={property} />
        </div>
        <GuestReviews />
        <ListingBottomSections property={property} />
      </main>
      <footer className="site-footer page-container">
        <span>© 2026 Airbnb Clone</span>
        <span>Designed for a comfortable stay in {property.location}</span>
      </footer>
    </>
  );
}