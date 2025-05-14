import Hero from './components/Hero';
import ThreeStepProcess from './components/ThreeStepProcess';
import ValueProposition from './components/ValueProposition';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ThreeStepProcess />
      <ValueProposition />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}
