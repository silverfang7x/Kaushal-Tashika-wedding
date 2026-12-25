import { useRef, useState } from 'react';
import { CONTENT } from '../content';

function PinIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5C8.4 2.5 5.5 5.4 5.5 9c0 4.8 6.5 12.2 6.5 12.2s6.5-7.4 6.5-12.2c0-3.6-2.9-6.5-6.5-6.5Z"
        stroke="#A8843F"
        strokeWidth="1.5"
        fill="#F7F2E7"
      />
      <circle cx="12" cy="9" r="2.3" fill="#A8843F" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.12.37 2.33.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.27.2 2.48.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2Z"
        stroke="#A8843F"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * S8 — Redesigned Venue & Guest Parking section (3 clear vertical zones):
 * - TOP ZONE: Open pale sky ABOVE the Taj dome (VENUE, Taj Khema, address)
 * - MIDDLE ZONE: Unobstructed sunlit Taj Mahal architecture
 * - LOWER ZONE: Over the reflecting pool & lotuses (Parking note, frosted-cover map, directions button)
 */
export function Scene8Venue() {
  const sectionRef = useRef<HTMLElement>(null);
  const [exploring, setExploring] = useState(false);

  return (
    <section ref={sectionRef} className="s8-scene melt-both" aria-label="Venue and Parking Directions">
      <img
        src="/art/day-taj-pond.webp"
        alt="Sunlit Taj Mahal reflected in a turquoise lotus pond"
        className="s8-bg-img"
        loading="lazy"
      />

      {/* Soft top-down mist gradient behind upper-sky venue header */}
      <div className="s8-sky-scrim" aria-hidden="true" />
      {/* Soft bottom mist gradient behind lower-pool parking & map controls */}
      <div className="s8-water-scrim" aria-hidden="true" />

      {/* 1. TOP ZONE — Open sky above the Taj Mahal dome */}
      <header className="s8-zone-top">
        <p className="s8-eyebrow">{CONTENT.venue.heading}</p>
        <div className="s8-venues-stack">
          {CONTENT.venue.locations.map((loc, i) => (
            <div key={loc.name} className="s8-venue-block">
              {i > 0 && (
                <div className="s8-venue-divider" aria-hidden="true">
                  <span className="s8-venue-divider-line" />
                  <span className="s8-venue-divider-diamond" />
                  <span className="s8-venue-divider-line" />
                </div>
              )}
              <p className="s8-event-label">{loc.label}</p>
              <h2 className="s8-venue-name">{loc.name}</h2>
              <p className="s8-address">{loc.address}</p>
            </div>
          ))}
        </div>
      </header>

      {/* 2. MIDDLE ZONE — Unobstructed Taj Mahal dome, minarets & facade */}
      <div className="s8-zone-middle" aria-hidden="true" />

      {/* 3. LOWER ZONE — Over the reflecting pool & lotuses */}
      <div className="s8-zone-bottom">
        <div className="s8-parking-plaque">
          <p className="s8-parking-label">{CONTENT.venue.parkingHeading}</p>
          {CONTENT.venue.parkingSteps.map((step, i) => (
            <div key={step.label} className="s8-parking-block">
              {i > 0 && <span className="s8-parking-divider" aria-hidden="true" />}
              <p className="s8-parking-subheading">{step.label}</p>
              <p className="s8-parking-note">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="s8-map-frame">
          <div className="s8-map-inner">
            <iframe
              src={CONTENT.venue.mapEmbedUrl}
              title="Taj Khema guest parking map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="s8-map-iframe"
              style={{ pointerEvents: exploring ? 'auto' : 'none' }}
            />

            <button
              type="button"
              className={`s8-explore-cover ${exploring ? 'is-unlocked' : ''}`}
              onClick={() => setExploring(true)}
              aria-hidden={exploring}
              tabIndex={exploring ? -1 : 0}
            >
              <PinIcon />
              <span className="s8-cover-title">Taj Khema Guest Parking</span>
              <span className="s8-explore-pill">Tap to explore map</span>
            </button>

            {exploring && (
              <button
                type="button"
                className="s8-lock-pill"
                onClick={() => setExploring(false)}
              >
                Lock map
              </button>
            )}
          </div>
        </div>

        <a
          className="s8-maps-btn"
          href={CONTENT.venue.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          GET DIRECTIONS TO PARKING
        </a>

        {/* Matching translucent frosted-glass assistance box */}
        <div className="s8-assist-strip">
          <p className="s8-assist-label">{CONTENT.venue.assistanceHeading}</p>
          <p className="s8-assist-subtext">{CONTENT.venue.assistanceSubtext}</p>
          <div className="s8-assist-phones">
            {CONTENT.venue.assistancePhones.map((ph) => (
              <a key={ph.href} className="s8-assist-link" href={ph.href}>
                <PhoneIcon />
                <span>{ph.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
