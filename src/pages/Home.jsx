import SEOHead from '../components/shared/SEOHead';
import Hero from '../components/home/Hero';
import IndiaShowcase from '../components/home/IndiaShowcase';
import PopularCategories from '../components/home/PopularCategories';
import FeaturedDestinations from '../components/home/FeaturedDestinations';
import WhyChooseUs from '../components/home/WhyChooseUs';
import ProcessTimeline from '../components/home/ProcessTimeline';
import TourTypeExplorer from '../components/home/TourTypeExplorer';
import FavoriteTours from '../components/home/FavoriteTours';
import Testimonials from '../components/home/Testimonials';
import FAQPreview from '../components/home/FAQPreview';
import MobileExperience from '../components/home/MobileExperience';
import TravelStatsGallery from '../components/home/TravelStatsGallery';
import FinalCTA from '../components/home/FinalCTA';

const Home = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Pavan Tours",
    "image": "https://www.pavantours.com/logo.png",
    "@id": "",
    "url": "https://www.pavantours.com",
    "telephone": "+919422318440",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "F-50, Bhosale-Shinde Arcade, 1st Floor, Deccan Gymkhana, J.M. Road",
      "addressLocality": "Pune",
      "postalCode": "411004",
      "addressCountry": "IN"
    },
    "priceRange": "$$"
  };

  return (
    <div className="w-full">
      <SEOHead 
        title="Best Tour Packages from Pune | Pavan Tours" 
        description="Explore group tours, customized holidays, honeymoon packages, corporate travel and budget-friendly vacation planning with Pavan Tours, Pune's premium travel agency." 
        schema={schema}
      />
      
      <Hero />
      <IndiaShowcase />
      <PopularCategories />
      <FeaturedDestinations />
      <WhyChooseUs />
      <TourTypeExplorer />
      <FavoriteTours />
      <ProcessTimeline />
      <Testimonials />
      <TravelStatsGallery />
      <FAQPreview />
      <MobileExperience />
      <FinalCTA />
    </div>
  );
};

export default Home;
