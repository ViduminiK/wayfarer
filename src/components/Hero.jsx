import { ArrowRight, MapPin } from 'lucide-react';
import './Hero.css';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=80';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div
        className="hero__media"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        role="img"
        aria-label="Misty mountain valley and winding lake at sunrise"
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__content">
        <span className="hero__eyebrow">
          <MapPin size={15} aria-hidden="true" />
          Curated Journeys &amp; Stays
        </span>

        <h1 id="hero-heading" className="hero__title">
          The World Is Waiting. Go Find It.
        </h1>

        <p className="hero__subtitle">
          Discover handpicked stays, hidden trails, and unforgettable cultural
          moments across continents—designed for travelers who crave more than a
          checklist.
        </p>

        <div className="hero__actions">
          <a href="#destinations" className="hero__cta">
            Explore Destinations
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
