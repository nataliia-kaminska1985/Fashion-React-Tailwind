import Container from "../components/ui/Container";
import Header from "../components/header/Header";
import Promo from "../components/promo/Promo";
import Brands from "../components/brands/Brands";
import Card from "../components/card/Card";
import Arrivals from "../components/arrivals/Arrivals";
import PromoSection from "../components/promoSection/PromoSection";
import SaleData from "../components/sale/SaleData";
import FeaturedCollection from "../components/featuredCollection/FeaturedCollection";

function HomePage() {
  return (
    <main>
      <Header />
      <Promo />
      <Brands />
      <Arrivals />
      <SaleData />
      <FeaturedCollection />
    </main>
  );
}

export default HomePage;
