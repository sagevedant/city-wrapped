import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  CATEGORY_COPY,
  CITIES,
  SOURCES,
  cityNumberLabel,
  cityPath,
  formatLikes,
} from '../data';
import type { City, CityCategory } from '../data/types';
import { BrandMark } from './BrandMark';
import { Icon } from './Icons';
import { Motif } from './Motif';

type Filter = 'all' | CityCategory;

const FILTERS: Filter[] = ['all', 'india', 'world', 'global'];

const HERO_SLUGS = ['pune', 'bristol', 'varanasi'];

function paletteVars(city: City): CSSProperties {
  return {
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
}

function HeroStack() {
  const cards = HERO_SLUGS.map((slug) => CITIES.find((city) => city.slug === slug)).filter(
    (city): city is City => Boolean(city),
  );

  return (
    <div className="hero-stack" aria-label="Featured city stories">
      {cards.map((city, i) => (
        <Link
          key={city.slug}
          to={cityPath(city)}
          className={`hero-card hero-card-${i + 1}`}
          style={paletteVars(city)}
          aria-label={`Open ${city.name}'s Wrapped`}
        >
          <div className="hero-card-art" aria-hidden="true">
            <Motif pattern={city.pattern} />
          </div>
          <div className="hero-card-top">
            <span>CITY WRAPPED</span>
            <span>NO. {cityNumberLabel(city)}</span>
          </div>
          <div className="hero-card-body">
            <span className="hero-card-region">{city.region}</span>
            <strong className="hero-card-name">{city.name}</strong>
          </div>
          <div className="hero-card-headline">
            <strong>{city.headline.value}</strong>
            <span>{city.headline.label}</span>
          </div>
          <div className="hero-card-foot">
            <span>Open story</span>
            <Icon name="arrow-up-right" size={16} />
          </div>
        </Link>
      ))}
      <div className="hero-sticker" aria-hidden="true">
        <span className="hero-sticker-star">✦</span>
        <span>
          REAL TWEETS.
          <br />
          REAL RECEIPTS.
        </span>
      </div>
    </div>
  );
}

function CityCard({ city }: { city: City }) {
  return (
    <Link
      to={cityPath(city)}
      className="city-card"
      style={paletteVars(city)}
      aria-label={`Open ${city.name}'s Wrapped — ${city.headline.value} ${city.headline.label}`}
    >
      <div className="city-card-art" aria-hidden="true">
        <Motif pattern={city.pattern} />
      </div>
      <div className="city-card-top">
        <span className="city-card-tag">{city.tag}</span>
        <span className="city-card-no">NO. {cityNumberLabel(city)}</span>
      </div>

      <div className="city-card-title">
        <h3>{city.name}</h3>
        <span>
          {city.region} · {city.country}
        </span>
      </div>

      <div className="city-card-stat">
        <strong>{city.headline.value}</strong>
        <span>{city.headline.label}</span>
      </div>

      <p className="city-card-dek">{city.dek}</p>

      <div className="city-card-foot">
        <span>Open Wrapped</span>
        <span className="city-card-go" aria-hidden="true">
          <Icon name="arrow-up-right" size={18} />
        </span>
      </div>
    </Link>
  );
}

function SourceLedger() {
  const sources = useMemo(() => Object.values(SOURCES), []);

  return (
    <details className="ledger">
      <summary>
        <span className="ledger-summary-copy">
          <span className="kicker">THE RECEIPT WALL</span>
          <strong>Open all {sources.length} posts</strong>
        </span>
        <span className="ledger-summary-meta">
          Dec 31, 2026 · #Checkin2027
          <span className="ledger-chevron" aria-hidden="true">
            +
          </span>
        </span>
      </summary>
      <div className="ledger-grid">
        {sources.map((source) => (
          <a
            key={source.id}
            className="ledger-item"
            href={source.url}
            target="_blank"
            rel="noreferrer noopener"
          >
            <div className="ledger-item-top">
              <span className="ledger-date">
                {source.dateLabel}
                {source.timeLabel ? ` · ${source.timeLabel}` : ''}
              </span>
              {source.tag && <span className="ledger-tag">{source.tag}</span>}
            </div>
            <p>{source.text}</p>
            <div className="ledger-item-foot">
              <span>
                {formatLikes(source.likes)} likes · {source.retweets.toLocaleString('en-IN')} reposts
              </span>
              <span className="ledger-open">
                On X <Icon name="arrow-up-right" size={14} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </details>
  );
}

export function Hub() {
  const [filter, setFilter] = useState<Filter>('all');
  const visibleCities = useMemo(
    () => (filter === 'all' ? CITIES : CITIES.filter((city) => city.category === filter)),
    [filter],
  );
  const cityCount = CITIES.filter((city) => city.category !== 'global').length;
  const briefingCount = CITIES.filter((city) => city.category === 'global').length;

  const hubUrl = typeof window !== 'undefined' ? window.location.href : 'https://citywrapped';
  const shareText = `I turned @riteshagar’s #Checkin2027 thread — all 18 posts from Dec 31, 2026 — into a Wrapped for ${cityCount} cities and ${briefingCount} global briefings.\n\n184 nights in Pune. 486 in Bristol. Rayagada out-booking the hills. No invented numbers. Just receipts. #CityWrapped`;
  const shareHref = `https://x.com/intent/post?${new URLSearchParams({ text: shareText, url: hubUrl }).toString()}`;

  return (
    <div className="hub">
      <header className="hub-nav">
        <Link to="/" className="hub-brand" aria-label="City Wrapped home">
          <BrandMark size={36} />
          <span className="hub-brand-copy">
            <strong>City Wrapped</strong>
            <span>The OYO Edition</span>
          </span>
        </Link>

        <nav className="hub-nav-links" aria-label="Primary">
          <a href="#cities">The cities</a>
          <a href="#receipts">The receipts</a>
          <a href="#about">What this is</a>
        </nav>

        <a
          className="hub-nav-cta"
          href="https://x.com/riteshagar"
          target="_blank"
          rel="noreferrer noopener"
        >
          <span>@riteshagar</span>
          <Icon name="arrow-up-right" size={15} />
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="hero-pill">
              <span className="hero-pill-dot" aria-hidden="true" />
              #Checkin2027, wrapped city by city
            </span>

            <h1>
              The year the world
              <br />
              <em>checked in.</em>
            </h1>

            <p className="hero-lede">
              Ritesh Agarwal’s #Checkin2027 thread — all 18 posts from December 31, 2026 —
              turned into a Wrapped for the cities in it. Real numbers. Real receipts.{' '}
              <strong>No invented stats.</strong>
            </p>

            <div className="hero-actions">
              <Link to="/c/pune" className="primary-button">
                <span>Open Pune’s Wrapped</span>
                <span className="primary-button-icon" aria-hidden="true">
                  <Icon name="arrow-right" size={18} />
                </span>
              </Link>
              <a className="text-link" href="#cities">
                Browse all {CITIES.length} stories <span aria-hidden="true">↓</span>
              </a>
            </div>

            <p className="hero-fineprint">
              <Icon name="receipt" size={16} />
              <span>
                {Object.keys(SOURCES).length} public X posts, all posted Dec 31, 2026 · every stat
                linked · city, country and company-wide figures clearly labelled
              </span>
            </p>
          </div>

          <div className="hero-visual">
            <div className="hero-blob" aria-hidden="true" />
            <HeroStack />
            <p className="hero-visual-note">
              Swipe-style stories, built from <strong>@riteshagar’s own tweets</strong>.
            </p>
          </div>
        </section>

        <section className="stat-band" aria-label="Numbers behind City Wrapped">
          <div className="stat-band-item stat-band-highlight">
            <span className="stat-band-label">PUNE · DEC 31, 2026</span>
            <strong>184</strong>
            <span className="stat-band-copy">nights in a single Pune hotel room — booked and checked in same day</span>
            <a href={SOURCES['2138550532411392336'].url} target="_blank" rel="noreferrer noopener">
              Receipt <Icon name="arrow-up-right" size={13} />
            </a>
          </div>
          <div className="stat-band-item">
            <span className="stat-band-label">BRISTOL · DEC 31, 2026</span>
            <strong>486</strong>
            <span className="stat-band-copy">nights in one Bristol walk-in — checkout is in 2027</span>
            <a href={SOURCES['2138556127038337293'].url} target="_blank" rel="noreferrer noopener">
              Receipt <Icon name="arrow-up-right" size={13} />
            </a>
          </div>
          <div className="stat-band-item">
            <span className="stat-band-label">PRISM · 2026</span>
            <strong>5.5 crore</strong>
            <span className="stat-band-copy">estimated guests across 31 countries and territories</span>
            <a href={SOURCES['2138547770126750025'].url} target="_blank" rel="noreferrer noopener">
              Receipt <Icon name="arrow-up-right" size={13} />
            </a>
          </div>
          <div className="stat-band-item">
            <span className="stat-band-label">DALLAS + HOUSTON · 2026</span>
            <strong>~9 in 10</strong>
            <span className="stat-band-copy">check-ins booked on the day of arrival</span>
            <a href={SOURCES['2138624999963660503'].url} target="_blank" rel="noreferrer noopener">
              Receipt <Icon name="arrow-up-right" size={13} />
            </a>
          </div>
        </section>

        <section className="cities-section" id="cities">
          <div className="section-head">
            <div>
              <span className="kicker">PICK YOUR CITY</span>
              <h2>
                Eighteen cities. <em>Twenty-five stories.</em>
              </h2>
            </div>
            <p>
              Start with the longest stays, follow the booking battles, or zoom out to the global
              briefings. Each story is a one-minute scroll through Ritesh’s own posts from Dec 31,
              2026.
            </p>
          </div>

          <div className="filter-row" role="tablist" aria-label="Filter stories">
            {FILTERS.map((item) => {
              const count =
                item === 'all' ? CITIES.length : CITIES.filter((city) => city.category === item).length;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={filter === item}
                  className={`filter-pill${filter === item ? ' is-active' : ''}`}
                  onClick={() => setFilter(item)}
                >
                  {CATEGORY_COPY[item]}
                  <span>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="city-grid" aria-live="polite">
            {visibleCities.map((city) => (
              <CityCard key={city.slug} city={city} />
            ))}
          </div>
        </section>

        <section className="method-section" id="receipts">
          <div className="method-head">
            <span className="kicker">THE RECEIPTS</span>
            <h2>
              Sourced, not spun. <em>Every number has a paper trail.</em>
            </h2>
            <p>
              This is a fan-made Wrapped, not an OYO or PRISM dashboard. Every figure comes from a
              public post by Ritesh Agarwal (
              <a href="https://x.com/riteshagar" target="_blank" rel="noreferrer noopener">
                @riteshagar
              </a>
              ) published on December 31, 2026, and each card tells you exactly what kind of number
              you’re looking at.
            </p>
          </div>

          <div className="method-grid">
            <article className="method-card">
              <span className="method-no">01</span>
              <h3>Sourced, not spun.</h3>
              <p>
                Tap “Receipt” on any card to read the exact X post, the time it was posted and its
                engagement. No estimate gets dressed up as a fact — and no city gets a number
                Ritesh didn’t share.
              </p>
            </article>
            <article className="method-card">
              <span className="method-no">02</span>
              <h3>Scope is on the label.</h3>
              <p>
                A <b>City stat</b> is about that city (or a city pair Ritesh named together).{' '}
                <b>Country-wide</b>, <b>India-wide</b> and <b>Company-wide</b> numbers sit alongside
                the story for context, never disguised as local data. Post likes are labelled{' '}
                <b>X post metrics</b>.
              </p>
            </article>
            <article className="method-card">
              <span className="method-no">03</span>
              <h3>One afternoon only.</h3>
              <p>
                Every post here was published by @riteshagar on December 31, 2026, in a single
                #Checkin2027 thread between 1:38 pm and 7:00 pm IST. Posts from earlier years are
                not used. Where the thread gives a comparison but no number, the story says so.
              </p>
            </article>
          </div>

          <SourceLedger />

          <p className="method-footnote">
            Retrieved Dec 31, 2026 (7:14 pm IST) from @riteshagar’s #Checkin2027 thread: 18 posts, all
            published that day. Not affiliated with OYO, PRISM or Ritesh Agarwal. City names and
            spellings follow the posts. Post metrics move over time.
          </p>
        </section>

        <section className="closer" id="about">
          <div className="closer-card">
            <div className="closer-copy">
              <span className="kicker">A NOTE TO @RITESHAGAR</span>
              <h2>
                Built in one afternoon for the man who ended his thread in <em>Rayagada.</em>
              </h2>
              <p>
                You went from a hotel owner in Pune and a 486-night walk-in in Bristol to 3 am
                bookings and your 19-year-old self — all in 18 posts on one December afternoon. We
                turned every one of them into a Wrapped for the cities in them. If PRISM drops the
                next CheckIn thread, we’ll wrap that too.
              </p>
              <div className="closer-actions">
                <a className="primary-button primary-button-dark" href={shareHref} target="_blank" rel="noreferrer noopener">
                  <span>Share City Wrapped on X</span>
                  <span className="primary-button-icon" aria-hidden="true">
                    <Icon name="arrow-up-right" size={18} />
                  </span>
                </a>
                <a className="text-link" href="https://x.com/riteshagar" target="_blank" rel="noreferrer noopener">
                  @riteshagar on X <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="closer-stamp" aria-hidden="true">
              <span className="closer-stamp-top">CITY BY CITY</span>
              <strong>
                CHECKED
                <br />
                IN.
              </strong>
              <span className="closer-stamp-bottom">DEC 31, 2026 · 25 STORIES</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="hub-footer">
        <div className="hub-footer-brand">
          <BrandMark size={28} />
          <span>City Wrapped · The OYO Edition</span>
        </div>
        <p>
          Unofficial fan project. Not affiliated with OYO, PRISM or Ritesh Agarwal. Every stat is
          quoted from @riteshagar’s #Checkin2027 posts on X, all published Dec 31, 2026; post
          metrics at retrieval that day.
        </p>
        <a href="#top" className="hub-footer-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </div>
  );
}
