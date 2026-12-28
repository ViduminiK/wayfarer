import { ArrowUpRight, Clock, MapPin, Star } from 'lucide-react';

function DestinationCard({ destination }) {
  const { name, region, tagline, pricePerNight, rating, duration, image } =
    destination;

  return (
    <article className="destination-card">
      <div className="destination-card__media">
        <img src={image} alt={name} className="destination-card__image" />
        <span className="destination-card__rating" aria-label={`Rated ${rating} out of 5`}>
          <Star size={14} fill="currentColor" aria-hidden="true" />
          {rating}
        </span>
      </div>

      <div className="destination-card__body">
        <p className="destination-card__region">
          <MapPin size={14} aria-hidden="true" />
          {region}
        </p>

        <h3 className="destination-card__title">{name}</h3>
        <p className="destination-card__tagline">{tagline}</p>

        <div className="destination-card__meta">
          <span className="destination-card__duration">
            <Clock size={14} aria-hidden="true" />
            {duration}
          </span>
          <span className="destination-card__price">
            <strong>${pricePerNight}</strong> / night
          </span>
        </div>

        <button type="button" className="destination-card__button">
          View Details
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default DestinationCard;
