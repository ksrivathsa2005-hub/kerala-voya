
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ITINERARY, ROUTE_STOPS } from './constants';
import { ItineraryDay, Activity } from './types';

/* ============================================
   SCROLL PROGRESS HOOK — drives all animations
   Returns 0→1 as element scrolls through viewport
   ============================================ */
function useScrollProgress(ref: React.RefObject<HTMLElement | null>, offset = 0) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 = element just entering bottom, 1 = element fully left top
      const raw = (vh - (rect.top - offset)) / (vh + rect.height);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [ref, offset]);

  return progress;
}

/* ============================================
   HERO SECTION — cinematic entrance
   ============================================ */
const HeroSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [loaded, setLoaded] = useState(false);
  const progress = useScrollProgress(ref as React.RefObject<HTMLElement>);

  useEffect(() => { setTimeout(() => setLoaded(true), 200); }, []);

  // As you scroll down, hero fades out + zooms + blurs
  // Hero starts at progress ~0.5 (full screen at top)
  const heroFade = Math.max(0, Math.min(1, 1 - (progress - 0.5) * 2));
  const heroScale = 1 + (progress - 0.5) * 0.2;
  const heroBlur = Math.max(0, (progress - 0.5) * 15);

  return (
    <section ref={ref} className="hero-section" id="hero">
      <div
        className="hero-bg"
        style={{
          transform: `scale(${heroScale})`,
          filter: `blur(${heroBlur}px)`,
          opacity: heroFade,
        }}
      >
        <img
          src="https://lp-cms-production.imgix.net/2025-04/shutterstock2454866115.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop"
          alt="Kerala Backwaters"
        />
        <div className="hero-overlay" />
      </div>

      <div
        className="relative z-10 px-6 w-full max-w-lg mx-auto"
        style={{
          opacity: heroFade,
          transform: `translateY(${progress * -80}px) scale(${1 - progress * 0.1})`,
        }}
      >
        <div
          className={`transition-all duration-700 ease-out ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '0.3s' }}
        >
          <span className="hero-badge">Srivathsa's Itinerary</span>
        </div>

        <h1
          className={`hero-title transition-all duration-700 ease-out ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '0.5s' }}
        >
          <span className="hero-title-letter" style={{ animationDelay: '0.6s' }}>K</span>
          <span className="hero-title-letter" style={{ animationDelay: '0.7s' }}>e</span>
          <span className="hero-title-letter" style={{ animationDelay: '0.8s' }}>r</span>
          <span className="hero-title-letter" style={{ animationDelay: '0.9s' }}>a</span>
          <span className="hero-title-letter" style={{ animationDelay: '1.0s' }}>l</span>
          <span className="hero-title-letter" style={{ animationDelay: '1.1s' }}>a</span>
        </h1>

        <p
          className={`text-[12px] tracking-[0.35em] uppercase text-white/50 font-bold transition-all duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ transitionDelay: '1.3s', textShadow: '0 1px 8px rgba(0,0,0,0.6)' }}
        >
          God's Own Country
        </p>

        <div
          className={`hero-divider transition-all duration-1000 ${loaded ? 'opacity-100 w-16' : 'opacity-0 w-0'}`}
          style={{ transitionDelay: '1.5s' }}
        />

        <p
          className={`text-xl text-white/70 font-light tracking-widest transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '1.6s' }}
        >
          29 April — 4 May
        </p>

        <div
          className={`flex flex-wrap justify-center gap-6 sm:gap-8 mt-8 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '1.9s' }}
        >
          {[
            { val: '6', label: 'Days' },
            { val: '7', label: 'Places' },
            { val: '500+', label: 'km' },
          ].map((s, i) => (
            <div key={i} className="stat-block">
              <span className="stat-val">{s.val}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`scroll-indicator transition-all duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ transitionDelay: '2.4s', opacity: heroFade * 0.8 }}
      >
        <span>Scroll</span>
        <div className="scroll-mouse"><div className="scroll-dot" /></div>
      </div>
    </section>
  );
};

/* ============================================
   DAY COVER — cinematic full-screen reveal
   Day number grows huge, image parallaxes,
   everything fades to black at bottom
   ============================================ */
const DayCover: React.FC<{ day: ItineraryDay; index: number; isLast: boolean }> = ({ day, index, isLast }) => {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(ref as React.RefObject<HTMLElement>);

  // Phases: enter (0→0.5), hold/exit (0.5→1)
  const enterP = Math.min(1, progress * 2);
  const exitP = Math.max(0, (progress - 0.7) * 3.33); // Fades to black at the very end

  // Image: parallax + slow zoom
  const imgY = (1 - enterP) * 60 - exitP * 40;
  const imgScale = 1 + enterP * 0.08;

  // Day number: starts small, grows HUGE, then keeps growing as it fades
  const numScale = 0.3 + enterP * 0.7 + exitP * 3;
  const numOpacity = enterP * (1 - exitP);

  // Content: staggered slide-up entry + fade-out on exit
  const contentOpacity = enterP * (1 - exitP);
  const contentY = (1 - enterP) * 30; // Reduced Y offset

  // Fade to black overlay at bottom
  const blackOverlay = exitP;

  // Tilt effect based on scroll
  const tiltX = (progress - 0.5) * 3;

  return (
    <div
      ref={ref}
      id={`day-${day.dayNumber}`}
      className="day-cover"
      style={{
        perspective: '1200px',
      }}
    >
      {/* Background image with parallax */}
      <div
        className="day-cover-img-wrap"
        style={{
          transform: `translateY(${imgY}px) scale(${imgScale})`,
          filter: `brightness(${1 - exitP * 0.6}) saturate(${1 + enterP * 0.2 - exitP * 0.5})`,
        }}
      >
        <img src={day.image} alt={day.title} loading={index < 2 ? 'eager' : 'lazy'} />
      </div>

      {/* Gradient overlay */}
      <div className="day-cover-overlay" />

      {/* MEGA day number — grows into infinity */}
      <div
        className="day-number-mega"
        style={{
          transform: `scale(${numScale})`,
          opacity: numOpacity,
          filter: `blur(${exitP * 8}px)`,
        }}
      >
        {day.dayNumber}
      </div>

      {/* Content with 3D tilt */}
      <div
        className="day-cover-content"
        style={{
          opacity: Math.max(0, contentOpacity),
          transform: `translateY(${contentY}px) rotateX(${tiltX}deg)`,
        }}
      >
        {/* Animated line */}
        <div
          className="cover-accent-line"
          style={{ transform: `scaleX(${enterP})` }}
        />

        {/* Date */}
        <div
          className="day-cover-date"
          style={{
            opacity: enterP,
            transform: `translateX(${(1 - enterP) * -20}px)`,
          }}
        >
          {day.date} · {day.dayLabel}
        </div>

        {/* Title with clip reveal */}
        <h2 className="day-cover-title">
          <span
            className="title-reveal"
            style={{
              clipPath: `inset(0 ${(1 - enterP) * 100}% 0 0)`,
            }}
          >
            {day.title}
          </span>
        </h2>

        {/* Tagline slides in */}
        <p
          className="day-cover-tagline"
          style={{
            opacity: Math.max(0, enterP * 2 - 1),
            transform: `translateY(${Math.max(0, (1 - enterP * 2)) * 15}px)`,
          }}
        >
          "{day.tagline}"
        </p>

        {/* Location with icon animation */}
        <div
          className="day-cover-location"
          style={{
            opacity: Math.max(0, enterP * 3 - 2),
            transform: `scale(${0.8 + Math.min(enterP * 3 - 2, 1) * 0.2})`,
          }}
        >
          <span className="loc-pin">📍</span>
          <span>{day.location}</span>
        </div>

        {/* See plan hint */}
        <div
          className="day-cover-hint"
          style={{
            opacity: Math.max(0, enterP * 4 - 3) * (1 - exitP),
          }}
        >
          <span>see plan</span>
          <span className="day-cover-hint-arrow">↓</span>
        </div>
      </div>

      {/* Overnight badge — slides in from right */}
      <div
        className="overnight-badge"
        style={{
          opacity: Math.max(0, enterP * 2 - 0.8),
          transform: `translateX(${Math.max(0, (1 - enterP * 2)) * 60}px)`,
        }}
      >
        <span>🌙</span>
        <span>{day.overnight}</span>
      </div>

      {/* FADE TO BLACK — cinematic transition */}
      <div
        className="fade-to-black"
        style={{ opacity: blackOverlay }}
      />

      {/* Particle sparkles during transition */}
      {exitP > 0.1 && (
        <div className="transition-particles" style={{ opacity: exitP }}>
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${15 + i * 14}%`,
                animationDelay: `${i * 0.15}s`,
                animationDuration: `${1.5 + i * 0.3}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/* ============================================
   DAY DETAILS — emerges from darkness
   ============================================ */
const DayDetails: React.FC<{ day: ItineraryDay; isLast: boolean }> = ({ day, isLast }) => {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(ref as React.RefObject<HTMLElement>);

  const enterP = Math.min(1, progress * 4); // Trigger staggered reveal quickly

  return (
    <div ref={ref} className="day-details">
      {/* Glowing top connector */}
      <div
        className="details-connector"
        style={{
          opacity: enterP,
          transform: `scaleY(${enterP})`,
        }}
      />

      {/* Description with typewriter-ish reveal */}
      <div
        className="detail-block"
        style={{
          opacity: enterP,
          transform: `translateY(${(1 - enterP) * 40}px)`,
          filter: `blur(${(1 - enterP) * 4}px)`,
        }}
      >
        <p className="day-description">{day.description}</p>
      </div>

      {/* Schedule label with line animation */}
      <div
        className="detail-block"
        style={{
          opacity: Math.max(0, enterP * 2 - 0.5),
          transform: `translateX(${Math.max(0, (1 - enterP * 2)) * -30}px)`,
        }}
      >
        <div className="activities-label">
          <span className="label-line" style={{ transform: `scaleX(${Math.max(0, enterP * 2 - 0.5)})` }} />
          Schedule
        </div>
      </div>

      {/* Activities — each slides in with different animation */}
      {day.activities.map((act: Activity, i: number) => {
        const actP = Math.max(0, Math.min(1, (progress - 0.1 - i * 0.08) / 0.2));
        const isEven = i % 2 === 0;
        return (
          <div
            key={i}
            className="activity-item"
            style={{
              opacity: actP,
              transform: `translateY(${(1 - actP) * 20}px) scale(${0.98 + actP * 0.02})`,
              filter: `blur(${(1 - actP) * 2}px)`,
            }}
          >
            <div className="activity-emoji" style={{ transform: `rotate(${(1 - actP) * 180}deg) scale(${actP})` }}>
              {act.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="activity-time">{act.time}</div>
              <div className="activity-name">{act.title}</div>
              <div className="activity-desc">{act.description}</div>
            </div>
          </div>
        );
      })}

      {/* Highlights — pop in like bubbles */}
      <div className="highlights-wrap">
        {day.highlights.map((h, i) => {
          const chipP = Math.max(0, Math.min(1, (progress - 0.35 - i * 0.05) / 0.15));
          return (
            <span
              key={h}
              className="highlight-chip"
              style={{
                opacity: chipP,
                transform: `scale(${0.3 + chipP * 0.7}) rotate(${(1 - chipP) * 12}deg)`,
              }}
            >
              {h}
            </span>
          );
        })}
      </div>

      {/* Next day separator */}
      {!isLast && (
        <div className="day-end-separator">
          <div
            className="day-end-line"
            style={{
              transform: `scaleX(${Math.max(0, progress * 2 - 0.8)})`,
            }}
          />
          <span
            className="day-end-text"
            style={{
              opacity: Math.max(0, progress * 3 - 2),
              transform: `scale(${0.5 + Math.max(0, progress * 3 - 2) * 0.5})`,
            }}
          >
            next day
          </span>
          <div
            className="day-end-line"
            style={{
              transform: `scaleX(${Math.max(0, progress * 2 - 0.8)})`,
            }}
          />
        </div>
      )}

      {/* Fade out last details section to black */}
      {isLast && (
        <div
          className="details-fadeout"
          style={{ opacity: Math.max(0, progress * 2 - 1) }}
        />
      )}
    </div>
  );
};

/* ============================================
   ARC TIMELINE (fixed left side)
   ============================================ */
const ArcTimeline: React.FC<{ activeDay: number }> = ({ activeDay }) => {
  const totalDays = ITINERARY.length;
  const height = 300;
  const cx = -10;
  const cy = height / 2;
  const rx = 38;
  const ry = height / 2;

  const getPoint = (t: number) => {
    const angle = -Math.PI / 2 + (Math.PI * t);
    const x = cx + rx * Math.cos(angle);
    const y = cy + ry * Math.sin(angle);
    return { x: x + 14, y: y + 20 };
  };

  const pathPoints: string[] = [];
  const steps = 50;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = getPoint(t);
    pathPoints.push(`${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`);
  }
  const pathD = pathPoints.join(' ');

  const dots = ITINERARY.map((day, i) => {
    const t = totalDays === 1 ? 0.5 : i / (totalDays - 1);
    return { ...getPoint(t), day };
  });

  const progress = totalDays <= 1 ? 1 : activeDay / (totalDays - 1);
  const pathLen = 600;
  const dashOffset = pathLen * (1 - progress);

  const scrollToDay = (dayNum: number) => {
    const el = document.getElementById(`day-${dayNum}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="arc-timeline" aria-label="Day navigation">
      <svg className="arc-svg" viewBox="0 0 44 340" fill="none">
        <path d={pathD} className="arc-path-bg" />
        <path
          d={pathD}
          className="arc-path-progress"
          style={{ strokeDashoffset: dashOffset }}
        />
        {dots.map((dot, i) => (
          <g
            key={dot.day.id}
            className={`arc-dot ${i === activeDay ? 'active' : ''} ${i < activeDay ? 'past' : ''}`}
            onClick={() => scrollToDay(dot.day.dayNumber)}
          >
            {/* Glow ring on active */}
            {i === activeDay && (
              <circle
                className="dot-glow"
                cx={dot.x}
                cy={dot.y}
                r={10}
              />
            )}
            <circle
              className="dot-bg"
              cx={dot.x}
              cy={dot.y}
              r={i === activeDay ? 6 : 4}
              fill={i <= activeDay ? '#c9a84c' : 'rgba(255,255,255,0.12)'}
            />
            <text
              className="dot-label"
              x={dot.x + 14}
              y={dot.y + 3.5}
              fontSize="8"
            >
              {dot.day.dayNumber}
            </text>
          </g>
        ))}
      </svg>
    </nav>
  );
};

/* ============================================
   FOOTER
   ============================================ */
const Footer: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const progress = useScrollProgress(ref as React.RefObject<HTMLElement>);
  const enterP = Math.min(1, progress / 0.4);

  return (
    <footer ref={ref} className="trip-footer">
      <div
        className="route-bar"
        style={{
          opacity: enterP,
          transform: `translateY(${(1 - enterP) * 30}px)`,
        }}
      >
        {ROUTE_STOPS.map((stop, i) => {
          const stopP = Math.max(0, Math.min(1, (enterP * ROUTE_STOPS.length - i) / 1.5));
          return (
            <React.Fragment key={`${stop}-${i}`}>
              <span
                className="route-stop"
                style={{
                  opacity: stopP,
                  transform: `translateY(${(1 - stopP) * 10}px)`,
                }}
              >
                {stop}
              </span>
              {i < ROUTE_STOPS.length - 1 && (
                <span
                  className="route-arrow"
                  style={{ opacity: stopP * 0.6 }}
                >
                  →
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div
        className="text-center mt-6 space-y-2"
        style={{
          opacity: Math.max(0, enterP * 2 - 1),
        }}
      >
        <p className="text-white/8 text-[9px] tracking-[0.3em] uppercase">
          29 April – 4 May · 6 Days
        </p>
        <div className="w-6 h-px bg-[#c9a84c]/8 mx-auto" />
        <p className="text-white/6 text-[9px]">Made with ❤️ for our family</p>
      </div>
    </footer>
  );
};

/* ============================================
   MAIN APP
   ============================================ */
const App: React.FC = () => {
  const [activeDay, setActiveDay] = useState(0);
  const [showArc, setShowArc] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ITINERARY.forEach((day, i) => {
      const el = document.getElementById(`day-${day.dayNumber}`);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveDay(i); },
        { threshold: 0.3, rootMargin: '-10% 0px -10% 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      setShowArc(scrollY > vh * 0.6);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToDay = (dayNum: number) => {
    const el = document.getElementById(`day-${dayNum}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0f0c] text-[#f0e6d3] font-sans">
      {/* Mobile Header */}
      <div
        className="mobile-header flex items-center justify-between"
        style={{
          transform: `translateY(${showArc ? '0' : '-100%'})`,
          opacity: showArc ? 1 : 0,
        }}
      >
        <div className="mobile-header-day">
          Day {ITINERARY[activeDay].dayNumber}
        </div>
        <div className="mobile-header-title">
          {ITINERARY[activeDay].title}
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div
        className="mobile-pill-nav"
        style={{
          transform: `translateX(-50%) translateY(${showArc ? '0' : '100px'})`,
          opacity: showArc ? 1 : 0,
        }}
      >
        {ITINERARY.map((day, i) => (
          <button
            key={day.id}
            className={`pillar-item ${i === activeDay ? 'active' : ''}`}
            onClick={() => scrollToDay(day.dayNumber)}
          >
            {day.dayNumber}
          </button>
        ))}
      </div>

      <div
        className="transition-opacity duration-500"
        style={{ opacity: showArc ? 1 : 0, pointerEvents: showArc ? 'auto' : 'none' }}
      >
        <ArcTimeline activeDay={activeDay} />
      </div>

      <HeroSection />

      {ITINERARY.map((day, i) => (
        <React.Fragment key={day.id}>
          <DayCover day={day} index={i} isLast={i === ITINERARY.length - 1} />
          <DayDetails day={day} isLast={i === ITINERARY.length - 1} />
        </React.Fragment>
      ))}

      <Footer />
    </div>
  );
};

export default App;
