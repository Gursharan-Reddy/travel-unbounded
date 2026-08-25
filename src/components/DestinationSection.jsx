import DestinationCard from './DestinationCard';

export default function DestinationSection({ title, destinations }) {
  return (
    <section className="container">
      <h2 className="section-title">{title}</h2>
      <div className="grid">
        {destinations.map((dest) => (
          <DestinationCard key={dest.id} destination={dest} />
        ))}
      </div>
    </section>
  );
}