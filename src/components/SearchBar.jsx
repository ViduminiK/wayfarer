import { useState } from 'react';
import { Calendar, MapPin, Search, Users } from 'lucide-react';
import './SearchBar.css';

const SUGGESTED_DESTINATIONS = [
  'Bali, Indonesia',
  'Ella, Sri Lanka',
  'Swiss Alps, Switzerland',
  'Kyoto, Japan',
];

function SearchBar({ onSearch }) {
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [travellers, setTravellers] = useState(2);
  const [statusMessage, setStatusMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleCheckInChange = (e) => {
    const nextCheckIn = e.target.value;
    setCheckIn(nextCheckIn);
    if (checkOut && nextCheckIn && checkOut < nextCheckIn) {
      setCheckOut(nextCheckIn);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (checkIn && checkOut && checkOut < checkIn) {
      setIsError(true);
      setStatusMessage('Check-out date must be on or after check-in date.');
      return;
    }

    const query = {
      destination: destination.trim(),
      checkIn,
      checkOut,
      travellers: Number(travellers),
    };

    setIsError(false);
    const targetLabel = query.destination || 'all destinations';
    const dateLabel =
      query.checkIn && query.checkOut
        ? ` from ${query.checkIn} to ${query.checkOut}`
        : '';

    setStatusMessage(
      `Showing stays for ${targetLabel}${dateLabel} (${query.travellers} ${
        query.travellers === 1 ? 'traveller' : 'travellers'
      }).`
    );

    if (typeof onSearch === 'function') {
      onSearch(query);
    }
  };

  return (
    <section className="search-section" aria-label="Travel search">
      <div className="container">
        <form className="search-bar" onSubmit={handleSubmit} noValidate>
          <div className="search-bar__field">
            <label htmlFor="search-destination" className="search-bar__label">
              <MapPin size={15} aria-hidden="true" />
              Destination
            </label>
            <input
              id="search-destination"
              type="text"
              list="wayfarer-destinations"
              className="search-bar__input"
              placeholder="Where to?"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
            <datalist id="wayfarer-destinations">
              {SUGGESTED_DESTINATIONS.map((place) => (
                <option key={place} value={place} />
              ))}
            </datalist>
          </div>

          <div className="search-bar__field">
            <label htmlFor="search-checkin" className="search-bar__label">
              <Calendar size={15} aria-hidden="true" />
              Check-in
            </label>
            <input
              id="search-checkin"
              type="date"
              className="search-bar__input"
              value={checkIn}
              onChange={handleCheckInChange}
            />
          </div>

          <div className="search-bar__field">
            <label htmlFor="search-checkout" className="search-bar__label">
              <Calendar size={15} aria-hidden="true" />
              Check-out
            </label>
            <input
              id="search-checkout"
              type="date"
              className="search-bar__input"
              min={checkIn || undefined}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>

          <div className="search-bar__field">
            <label htmlFor="search-travellers" className="search-bar__label">
              <Users size={15} aria-hidden="true" />
              Travellers
            </label>
            <select
              id="search-travellers"
              className="search-bar__input"
              value={travellers}
              onChange={(e) => setTravellers(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5, 6, 8].map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? 'Traveller' : 'Travellers'}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="search-bar__submit">
            <Search size={18} aria-hidden="true" />
            <span>Search</span>
          </button>
        </form>

        {statusMessage && (
          <p
            role="status"
            aria-live="polite"
            className={`search-bar__status ${isError ? 'is-error' : ''}`}
          >
            {statusMessage}
          </p>
        )}
      </div>
    </section>
  );
}

export default SearchBar;
