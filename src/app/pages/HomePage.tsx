import HeroSection from '../components/HeroSection';
import CategoryScroll from '../components/CategoryScroll';
import ProductGrid from '../components/ProductGrid';
import CollectionSection from '../components/CollectionSection';
import AboutSection from '../components/AboutSection';
import ReviewSection from '../components/ReviewSection';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryScroll />
      <ProductGrid />
      <CollectionSection />
      <AboutSection />
      <ReviewSection />
      <ContactSection />
    </>
  );
}
