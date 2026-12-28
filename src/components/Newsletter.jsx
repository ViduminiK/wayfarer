import { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import './Newsletter.css';

function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setStatus({
      type: 'success',
      message: `You're in! We'll send fresh trail guides to ${trimmed}.`,
    });
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      className="newsletter"
      aria-labelledby="newsletter-heading"
    >
      <div className="container">
        <div className="newsletter__card">
          <div className="newsletter__content">
            <span className="newsletter__eyebrow">
              <Mail size={15} aria-hidden="true" />
              Weekly Dispatch
            </span>
            <h2 id="newsletter-heading" className="newsletter__title">
              Your next adventure starts here.
            </h2>
            <p className="newsletter__subtitle">
              Get handpicked stays, hidden routes, and seasonal travel deals
              delivered straight to your inbox. No spam, ever.
            </p>
          </div>

          <form
            className="newsletter__form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="newsletter__input-group">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                className="newsletter__input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="newsletter__submit">
                Subscribe
                <Send size={16} aria-hidden="true" />
              </button>
            </div>

            {status.message && (
              <p
                role="status"
                aria-live="polite"
                className={`newsletter__status is-${status.type}`}
              >
                {status.type === 'success' && (
                  <CheckCircle2 size={16} aria-hidden="true" />
                )}
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
