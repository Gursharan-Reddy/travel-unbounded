import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DestinationSection from '@/components/DestinationSection';
import { destinations } from '@/data/destinations';
import Link from 'next/link';

export const metadata = {
  title: 'Travel Unbounded | Experiential Travel Experts',
  description: 'India\'s Most Trusted Experiential Travel Experts. Discover journeys built around people, culture and unforgettable experiences.'
};

export default function Home() {
  const indiaDestinations = destinations.filter((d) => d.category === 'india');
  const internationalDestinations = destinations.filter((d) => d.category === 'international');

  return (
    <>
      <Navbar />
      <header className="hero">
        <h1>India’s Most Trusted Experiential Travel Experts</h1>
        <p>Discover journeys built around people, culture and unforgettable experiences.</p>
        <Link href="/contact" className="btn-primary">Plan Your Trip</Link>
      </header>

      <DestinationSection title="India Destinations" destinations={indiaDestinations} />
      <DestinationSection title="International Destinations" destinations={internationalDestinations} />

      <Footer />
    </>
  );
}