import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About Us | Travel Unbounded',
  description: 'Learn about Travel Unbounded - born from a belief that the best journeys are built around people and authentic experiences.'
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="container">
        <h1 className="section-title">About Travel Unbounded</h1>
        
        <div className="about-grid">
          <div>
            <h2 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>India&apos;s Most Trusted Experiential Travel Experts</h2>
            <p style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>
              Travel Unbounded was born from a simple belief that the best journeys aren&apos;t sold from a catalogue. They&apos;re built around the people taking them.
            </p>
            <p style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>
              Headquartered in Bangalore with offices in Kerala and Nairobi, we design trips that blend comfort, culture, and raw nature. Every destination, resort, and activity we recommend has been personally experienced by our team.
            </p>
            <p style={{ color: 'var(--text-light)' }}>
              From spotting the Big Five at dawn in the Masai Mara to cruising Ha Long Bay at sunset—we go where real stories are written, and we bring you along.
            </p>
          </div>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80" 
              alt="Travel team" 
              style={{ width: '100%', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
          </div>
        </div>

        <section style={{ margin: '4rem 0' }}>
          <h2 className="section-title">Our Global Offices</h2>
          <div className="grid">
            <div className="office-card">
              <h3>Bengaluru - Headquarters</h3>
              <p>541, 7th Main Rd, HAL 2nd Stage</p>
              <p>Indiranagar, Bengaluru - 560008</p>
              <p>India</p>
            </div>
            <div className="office-card">
              <h3>Kochi - Kerala Office</h3>
              <p>LR Towers, S Janatha Road</p>
              <p>Palavivattom, Kochi - 682025</p>
              <p>India</p>
            </div>
            <div className="office-card">
              <h3>Nairobi - Kenya Office</h3>
              <p>Westpark Towers, Muthithi Road</p>
              <p>Nairobi, P.O. Box 6950</p>
              <p>Postal Code 00100, Kenya</p>
            </div>
          </div>
        </section>

        <section style={{ margin: '4rem 0' }}>
          <h2 className="section-title">Why Choose Us</h2>
          <div className="grid">
            <div className="card" style={{ padding: '1.5rem' }}>
              <h3>Personally-Vetted Experiences</h3>
              <p className="card-desc" style={{ marginTop: '0.5rem' }}>Every resort, trail, and activity is experienced firsthand by our team before recommendation.</p>
            </div>
            <div className="card" style={{ padding: '1.5rem' }}>
              <h3>Local Expert Guides</h3>
              <p className="card-desc" style={{ marginTop: '0.5rem' }}>Travel alongside knowledgeable local guides who unlock authentic cultural stories and hidden gems.</p>
            </div>
            <div className="card" style={{ padding: '1.5rem' }}>
              <h3>Custom Itineraries</h3>
              <p className="card-desc" style={{ marginTop: '0.5rem' }}>No cookie-cutter packages. Your journey is uniquely crafted around your pace and preferences.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}