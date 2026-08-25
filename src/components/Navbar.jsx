import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/" className="nav-brand">
        TRAVEL UNBOUNDED
      </Link>
      <ul className="nav-links">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About Us</Link></li>
        <li><Link href="/contact" className="nav-cta">Plan Your Trip</Link></li>
      </ul>
    </nav>
  );
}