import { useEffect, useRef, useState } from 'react';
import { CONTENT } from '../content';
import { DEFAULT_SCRUB, EASE_SETTLE, gsap, prefersReducedMotion, useGSAP } from '../motion/gsapSetup';
import { LineReveal } from '../motion/primitives';

const TARGET_ISO = '2027-01-18T11:30:00+05:30';
const TARGET_MS = new Date(TARGET_ISO).getTime();

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

function getTimeLeft(): TimeParts {
  const diff = TARGET_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return { days, hours, minutes, seconds, started: false };
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

function downloadIcs() {
  // 2027-01-18 11:30 AM IST (+05:30) = 06:00:00Z -> end 16:00:00Z (evening Vidaai)
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tashika and Kaushal//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:tashika-kaushal-2027-01-18@wedding',
    'DTSTAMP:20261224T000000Z',
    'DTSTART:20270118T060000Z',
    'DTEND:20270118T130000Z',
    'SUMMARY:Tashika & Kaushal Wedding',
    `LOCATION:${CONTENT.venue.name}, ${CONTENT.venue.address}`,
    'DESCRIPTION:Welcoming the Baraat at 11:30 AM, Wedding Feast (Preetibhoj) at 1:00 PM, Vidaai in the evening.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tashika-kaushal-wedding-18-jan-2027.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const GOOGLE_CAL_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' + encodeURIComponent('Tashika & Kaushal Wedding') +
  '&dates=20270118T113000/20270118T183000' +
  '&ctz=Asia/Kolkata' +
  '&location=' + encodeURIComponent(`${CONTENT.venue.name}, ${CONTENT.venue.address}`) +
  '&details=' + encodeURIComponent('Welcoming the Baraat, 11:30 AM. Wedding Feast (Preetibhoj), 1:00 PM. Vidaai, the tearful farewell, evening.');

function LotusUnit({ value, label, index }: { value: string; label: string; index: number }) {
  const unitRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !unitRef.current) return;
      gsap.fromTo(
        unitRef.current.querySelectorAll('.lotus-petal-open'),
        { scale: 0.55, opacity: 0.25 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          delay: index * 0.12,
          stagger: 0.05,
          ease: EASE_SETTLE,
          scrollTrigger: {
            trigger: unitRef.current,
            start: 'top 92%',
            toggleActions: 'play none none none',
          },
        },
      );
    },
    { scope: unitRef },
  );

  return (
    <div ref={unitRef} className="s6-lotus-unit">
      <div className="s6-lotus-art">
        <span key={value} className="s6-lotus-digit">
          {value}
        </span>
        <svg viewBox="0 0 80 56" fill="none" aria-hidden="true">
          <g transform="translate(40 38)" stroke="#A8843F" strokeWidth="0.9">
            <path className="lotus-petal-open" d="M0 -30 C10 -18, 11 -5, 0 4 C-11 -5, -10 -18, 0 -30 Z" fill="#F7F2E7" fillOpacity="0.92" />
            <path className="lotus-petal-open" d="M-23 -20 C-11 -16, -4 -7, 0 4 C-11 2, -23 -7, -23 -20 Z" fill="#D9929B" fillOpacity="0.38" />
            <path className="lotus-petal-open" d="M23 -20 C11 -16, 4 -7, 0 4 C11 2, 23 -7, 23 -20 Z" fill="#D9929B" fillOpacity="0.38" />
            <path className="lotus-petal-open" d="M-31 -1 C-19 -3, -8 0, 0 8 C-12 11, -25 9, -31 -1 Z" fill="#A9C4BC" fillOpacity="0.36" />
            <path className="lotus-petal-open" d="M31 -1 C19 -3, 8 0, 0 8 C12 11, 25 9, 31 -1 Z" fill="#A9C4BC" fillOpacity="0.36" />
          </g>
        </svg>
      </div>
      <span className="s6-lotus-label">{label}</span>
    </div>
  );
}

export function Scene6Date() {
  const sectionRef = useRef<HTMLElement>(null);
  const archRef = useRef<SVGPathElement>(null);
  const [time, setTime] = useState<TimeParts>(() => getTimeLeft());
  const [calOpen, setCalOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (!sectionRef.current || !archRef.current) return;
      const archLen = archRef.current.getTotalLength();

      if (prefersReducedMotion()) {
        gsap.set(archRef.current, { strokeDasharray: archLen, strokeDashoffset: 0 });
        gsap.set(['.s6-day-num', '.s6-month-year', '.s6-weekday'], {
          opacity: 1,
          y: 0,
        });
        return;
      }

      gsap.set(archRef.current, { strokeDasharray: archLen, strokeDashoffset: archLen });
      gsap.set(['.s6-day-num', '.s6-month-year', '.s6-weekday'], { opacity: 0.25, y: 12 });

      // Small arch draws over V3
      gsap.to(archRef.current, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.s6-v3-wrap',
          start: 'top 88%',
          end: 'top 42%',
          scrub: DEFAULT_SCRUB,
        },
      });

      // Centred date rises cleanly inside the painted marble frame
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.s6-date-centre',
          start: 'top 86%',
          end: 'center 52%',
          scrub: DEFAULT_SCRUB,
        },
      });

      tl.to('.s6-day-num', { opacity: 1, y: 0, ease: 'power2.out', duration: 0.35 }, 0)
        .to('.s6-month-year', { opacity: 1, y: 0, ease: 'power2.out', duration: 0.3 }, 0.22)
        .to('.s6-weekday', { opacity: 1, y: 0, ease: 'power2.out', duration: 0.28 }, 0.42);
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="s6-scene plate-9-16 melt-both" aria-label="Wedding Date and Countdown">
      {/* Painted inlaid Makrana marble background keeping 9:16 ratio */}
      <img
        src="/assets/scenes/s6-marble-inlay.webp"
        alt=""
        className="plate-img"
        loading="lazy"
      />

      <div className="s6-safe-box">
        {/* V3 under small Mughal arch */}
        <div className="s6-v3-wrap">
          <svg className="s6-small-arch" viewBox="0 0 260 66" fill="none" aria-hidden="true">
            <path
              ref={archRef}
              d="M16 60 C16 32, 76 22, 130 8 C184 22, 244 32, 244 60"
              stroke="#A8843F"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
          <LineReveal type="lines" className="s6-v3">
            {CONTENT.verses.v3.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </LineReveal>
        </div>

        {/* Centred date — empty SVG box removed */}
        <div className="s6-date-centre">
          <p className="s6-day-num">18</p>
          <p className="s6-month-year">January 2027</p>
          <p className="s6-weekday">Monday</p>
        </div>

        {/* Countdown to 2027-01-18T11:30:00+05:30 as four opening lotuses */}
        <div className="s6-countdown-wrap">
          {time.started ? (
            <p className="s6-begun">The celebrations have begun</p>
          ) : (
            <div className="s6-lotus-grid" aria-live="polite">
              <LotusUnit value={String(time.days)} label="days" index={0} />
              <LotusUnit value={pad2(time.hours)} label="hours" index={1} />
              <LotusUnit value={pad2(time.minutes)} label="minutes" index={2} />
              <LotusUnit value={pad2(time.seconds)} label="seconds" index={3} />
            </div>
          )}
        </div>

        {/* Add to calendar: .ics + Google Calendar (18 Jan 2027, 11:30 AM IST, Taj Khema) */}
        <div className="s6-cal-wrap">
          <button
            type="button"
            className="s6-cal-btn"
            onClick={() => setCalOpen((v) => !v)}
            aria-expanded={calOpen}
          >
            Add to calendar
          </button>

          {calOpen && (
            <div className="s6-cal-links">
              <button type="button" className="s6-cal-option" onClick={downloadIcs}>
                Download .ics
              </button>
              <a
                className="s6-cal-option"
                href={GOOGLE_CAL_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Calendar
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
