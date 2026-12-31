import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { CITIES, cityIndex, cityNumberLabel, getCity } from '../data';
import { buildPostText, cityUrl, xIntentUrl } from '../lib/share';
import { BrandMark } from './BrandMark';
import { Icon } from './Icons';
import { Motif } from './Motif';
import { ShareModal, SourceDrawer } from './Overlays';
import { SlideView } from './SlideView';

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}

type Gesture = {
  x: number;
  y: number;
  time: number;
  moved: boolean;
};

export function StoryPlayerRoute() {
  const { slug } = useParams<{ slug: string }>();
  const city = getCity(slug);

  if (!city) return <Navigate to="/" replace />;
  return <StoryPlayer key={city.slug} city={city} />;
}

function StoryPlayer({ city }: { city: NonNullable<ReturnType<typeof getCity>> }) {
  const navigate = useNavigate();
  const slides = city.slides;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [holding, setHolding] = useState(false);
  const [receipts, setReceipts] = useState<string[] | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const reduced = useReducedMotion();

  const contentRef = useRef<HTMLElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const slide = slides[Math.min(index, slides.length - 1)];
  const isOverlayOpen = receipts !== null || shareOpen;
  const isLast = index === slides.length - 1;
  const paused = holding || isOverlayOpen || reduced;

  const nextCity = CITIES[(cityIndex(city.slug) + 1) % CITIES.length];
  const numberLabel = cityNumberLabel(city);

  const slideDuration = slide.type === 'cover' ? 6500 : slide.type === 'share' ? 9000 : 10000;

  const goTo = useCallback(
    (target: number) => {
      if (target < 0 || target > slides.length - 1 || target === index) return;
      setDirection(target > index ? 'next' : 'prev');
      setIndex(target);
    },
    [index, slides.length],
  );

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Reset scroll position whenever the card changes.
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
  }, [index]);

  // Pause / resume, plus a fresh timer per card.
  useEffect(() => {
    if (paused || isLast) return;
    const timer = window.setTimeout(() => {
      setDirection('next');
      setIndex((current) => Math.min(current + 1, slides.length - 1));
    }, slideDuration);
    return () => window.clearTimeout(timer);
  }, [index, isLast, paused, slideDuration, slides.length]);

  // Lock page scroll and keep the tab title in sync while a story is open.
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${city.name} — City Wrapped`;
    document.body.classList.add('story-open');
    return () => {
      document.title = previousTitle;
      document.body.classList.remove('story-open');
    };
  }, [city.name]);

  // Keyboard controls.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isOverlayOpen) return;
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'Escape') {
        navigate('/');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, isOverlayOpen, navigate]);

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (isOverlayOpen) return;
    const target = event.target as HTMLElement;
    if (target.closest('button, a, input, textarea, select')) return;
    gesture.current = {
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
      moved: false,
    };
    setHolding(true);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const active = gesture.current;
    if (!active) return;
    if (Math.hypot(event.clientX - active.x, event.clientY - active.y) > 12) {
      active.moved = true;
    }
  };

  const finishGesture = (event: ReactPointerEvent<HTMLElement>, cancelled: boolean) => {
    const active = gesture.current;
    gesture.current = null;
    setHolding(false);
    if (!active || cancelled) return;

    const target = event.target as HTMLElement;
    if (target.closest('button, a, input, textarea, select')) return;

    const dx = event.clientX - active.x;
    const dy = event.clientY - active.y;
    const elapsed = performance.now() - active.time;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
      return;
    }

    if (!active.moved && elapsed < 400) {
      const rect = contentRef.current?.getBoundingClientRect();
      if (!rect) return;
      if (active.x < rect.left + rect.width * 0.32) goPrev();
      else goNext();
    }
  };

  const handlePost = () => {
    window.open(xIntentUrl(buildPostText(city), cityUrl(city)), '_blank', 'noopener,noreferrer');
  };

  const paletteVars = {
    '--bg': city.palette.bg,
    '--bg2': city.palette.bg2 ?? city.palette.bg,
    '--ink': city.palette.ink,
    '--accent': city.palette.accent,
    '--accent-ink': city.palette.accentInk,
    '--accent2': city.palette.accent2,
    '--accent2-ink': city.palette.accent2Ink,
    '--paper': city.palette.paper,
    '--paper-ink': '#17152A',
  } as CSSProperties;

  return (
    <div className={`player-shell${holding ? ' is-holding' : ''}`} style={paletteVars}>
      <div className="player-glow" aria-hidden="true" />

      <header className="player-topbar">
        <Link to="/" className="player-brand" aria-label="City Wrapped home">
          <BrandMark size={30} />
          <span>
            CITY WRAPPED <i>/ THE OYO EDITION</i>
          </span>
        </Link>
        <Link to="/" className="player-exit">
          <span>All cities</span>
          <Icon name="close" size={17} />
        </Link>
      </header>

      <div
        className="story-frame"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${city.name} Wrapped`}
      >
        <div className="story-backdrop" aria-hidden="true">
          <Motif pattern={city.pattern} />
        </div>

        <header className="story-header">
          <div className="progress-row" role="progressbar" aria-valuemin={1} aria-valuemax={slides.length} aria-valuenow={index + 1} aria-label={`Card ${index + 1} of ${slides.length}`}>
            {slides.map((item, i) => (
              <div
                key={i}
                className={`progress-track${i < index ? ' is-done' : ''}${i === index ? ' is-current' : ''}`}
              >
                {i === index && (
                  <div
                    key={`fill-${index}`}
                    className={`progress-fill${reduced ? ' is-static' : ''}`}
                    style={{
                      animationDuration: `${slideDuration}ms`,
                      animationPlayState: paused ? 'paused' : 'running',
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="story-meta">
            <Link to="/" className="story-city-pill">
              <span className="story-city-dot" aria-hidden="true" />
              <span>
                {city.name} <i>· {numberLabel}/{CITIES.length}</i>
              </span>
            </Link>
            <div className="story-tools">
              <button
                type="button"
                className="icon-button"
                onClick={() => setShareOpen(true)}
                aria-label={`Share ${city.name} recap card`}
              >
                <Icon name="share" size={18} />
              </button>
              <Link to="/" className="icon-button" aria-label="Close story and return to all cities">
                <Icon name="close" size={19} />
              </Link>
            </div>
          </div>
        </header>

        <main
          ref={contentRef}
          className="story-content"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(event) => finishGesture(event, false)}
          onPointerCancel={(event) => finishGesture(event, true)}
        >
          <div key={index} className={`slide-enter slide-enter-${direction}`}>
            <SlideView
              slide={slide}
              city={city}
              onOpenSources={setReceipts}
              onShare={() => setShareOpen(true)}
              onPost={handlePost}
              nextCity={nextCity}
              onNextCity={() => navigate(`/c/${nextCity.slug}`)}
            />
          </div>
        </main>

        <footer className="story-footer">
          <button
            type="button"
            className="story-nav"
            onClick={goPrev}
            disabled={index === 0}
            aria-label="Previous card"
          >
            <Icon name="arrow-left" size={19} />
          </button>

          <div className="story-footer-copy">
            <span className="story-count">
              {String(index + 1).padStart(2, '0')} <i>/ {String(slides.length).padStart(2, '0')}</i>
            </span>
            <span className="story-hint" aria-live="polite">
              {holding
                ? 'Paused — release to resume'
                : reduced
                  ? 'Auto-play off (reduced motion)'
                  : isLast
                    ? 'End of the receipts'
                    : 'Tap sides · Hold to pause'}
            </span>
          </div>

          <button
            type="button"
            className="story-nav"
            onClick={goNext}
            disabled={isLast}
            aria-label="Next card"
          >
            <Icon name="arrow-right" size={19} />
          </button>
        </footer>
      </div>

      <p className="player-desktop-hint" aria-hidden="true">
        <kbd>←</kbd> <kbd>→</kbd> move · hold to pause · <kbd>Esc</kbd> exit
      </p>

      {receipts !== null && (
        <SourceDrawer ids={receipts} city={city} onClose={() => setReceipts(null)} />
      )}
      {shareOpen && <ShareModal city={city} onClose={() => setShareOpen(false)} />}
    </div>
  );
}
