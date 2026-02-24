import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TasteCompass from './components/TasteCompass';
import BentoGrid from './components/BentoGrid';
import SocialLayer from './components/SocialLayer';
import FeedbackLoop from './components/FeedbackLoop';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TasteCompass />
      <BentoGrid />
      <SocialLayer />
      <FeedbackLoop />
      <Footer />
    </main>
  );
}
