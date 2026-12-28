import { DESTINATIONS } from '../data/destinations';
import DestinationCard from './DestinationCard';
import './Destinations.css';

function Destinations({ searchQuery, onClearSearch }) {
  const term = (searchQuery?.destination || '').trim().toLowerCase();

  const filteredDestinations = term
    ? DESTINATIONS.filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.country.toLowerCase().includes(term) ||
          item.region.toLowerCase().includes(term)
      )
    : DESTINATIONS;

  return (
    <section
      id="destinations"
      className="destinations"
      aria-labelledby="destinations-heading"
    >
      <div className="container">
        <div className="destinations__header">
          <div>
            <span className="destinations__eyebrow">Popular Destinations</span>
            <h2 id="destinations-heading" className="destinations__title">
              Where Will You Go Next?
            </h2>
          </div>

          {term && (
            <button
              type="button"
              className="destinations__reset"
              onClick={onClearSearch}
            >
              Show all destinations
            </button>
          )}
        </div>

        {filteredDestinations.length > 0 ? (
          <div className="destinations__grid">
            {filteredDestinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
              />
            ))}
          </div>
        ) : (
          <div className="destinations__empty">
            <p>
              No destinations matched <strong>&ldquo;{searchQuery.destination}&rdquo;</strong>.
            </p>
            <button
              type="button"
              className="destinations__reset"
              onClick={onClearSearch}
            >
              Reset filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Destinations;
