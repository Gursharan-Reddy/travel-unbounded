import Link from 'next/link';

export default function DestinationCard({ destination }) {
  return (
    <div className="card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={destination.image} alt={destination.name} className="card-img" />
      <div className="card-content">
        <h3 className="card-title">{destination.name}</h3>
        <p className="card-desc">{destination.description}</p>
        <div className="card-footer">
          <span className="card-price">From ₹{destination.price.toLocaleString()}</span>
          <Link href="/contact" className="card-btn">Enquire</Link>
        </div>
      </div>
    </div>
  );
}