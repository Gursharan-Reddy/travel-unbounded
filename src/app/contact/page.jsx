import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingForm from '@/components/BookingForm';

export const metadata = {
  title: 'Plan Your Trip | Travel Unbounded',
  description: 'Submit your travel enquiry and our expert guides will get back to you within 24 hours.'
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="container">
        <h1 className="section-title">Start Your Adventure</h1>
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}