import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import NewArrivals from "@/components/new-arrivals";
import Categories from "@/components/categories";
import OfferBanner from "@/components/offer-banner";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <NewArrivals />
        <Categories />
        <OfferBanner />
      </main>
      <Footer />
    </>
  );
}
