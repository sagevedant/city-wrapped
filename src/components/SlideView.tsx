import type { CSSProperties, ReactNode } from 'react';
import type {
  BarsSlide,
  City,
  CoverSlide,
  NoteSlide,
  QuoteSlide,
  ReceiptSlide,
  ShareSlide,
  Slide,
  StatScope,
  StatSlide,
} from '../data/types';
import { SOURCES } from '../data';
import { Icon } from './Icons';
import { Motif } from './Motif';

export type SlideActions = {
  onOpenSources: (ids: string[]) => void;
  onShare: () => void;
  onPost: () => void;
  nextCity?: City;
  onNextCity?: () => void;
};

type SlideViewProps = SlideActions & {
  slide: Slide;
  city: City;
};

const SCOPE_LABEL: Record<StatScope, string> = {
  city: 'CITY STAT',
  global: 'COMPANY-WIDE',
  india: 'INDIA-WIDE',
  post: 'X POST METRIC',
  country: 'COUNTRY-WIDE',
};

const SCOPE_TITLE: Record<StatScope, string> = {
  city: 'A figure Ritesh Agarwal stated for this city — or for a city pair it was named in — in his Dec 31, 2026 thread.',
  global: 'A company-wide figure from the Dec 31, 2026 thread, shared for context — not a figure for this city alone.',
  india: 'An India-wide figure or India comparison from the Dec 31, 2026 thread.',
  post: 'An engagement metric for an X post — not a business stat.',
  country: 'A country-level figure from the Dec 31, 2026 thread — not a figure for this city alone.',
};

const count = (n: number) => n.toLocaleString('en-IN');

function ScopeChip({ scope }: { scope: StatScope }) {
  return (
    <span className={`scope-chip scope-${scope}`} title={SCOPE_TITLE[scope]}>
      {SCOPE_LABEL[scope]}
    </span>
  );
}

function SourceLink({
  ids,
  onOpenSources,
  label,
}: {
  ids: string[];
  onOpenSources: (ids: string[]) => void;
  label?: string;
}) {
  const first = SOURCES[ids[0]];
  const resolved =
    label ??
    (ids.length > 1
      ? `${ids.length} receipts on X`
      : first
        ? `Ritesh Agarwal · ${first.dateLabel}`
        : 'View source');
  return (
    <button
      type="button"
      className="source-link"
      onClick={(event) => {
        event.stopPropagation();
        onOpenSources(ids);
      }}
    >
      <Icon name="receipt" size={15} />
      <span>{resolved}</span>
      <Icon name="arrow-up-right" size={14} />
    </button>
  );
}

function ReceiptLink({
  sourceId,
  onOpenSources,
  label = 'Open on X',
}: {
  sourceId: string;
  onOpenSources: (ids: string[]) => void;
  label?: string;
}) {
  const source = SOURCES[sourceId];
  return (
    <span className="receipt-links">
      <button
        type="button"
        className="source-link"
        onClick={(event) => {
          event.stopPropagation();
          onOpenSources([sourceId]);
        }}
      >
        <Icon name="receipt" size={15} />
        <span>Receipt</span>
      </button>
      {source && (
        <a
          className="source-link"
          href={source.url}
          target="_blank"
          rel="noreferrer noopener"
          onClick={(event) => event.stopPropagation()}
        >
          <span>{label}</span>
          <Icon name="arrow-up-right" size={14} />
        </a>
      )}
    </span>
  );
}

function Cover({ slide, city, onOpenSources }: { slide: CoverSlide; city: City; onOpenSources: SlideActions['onOpenSources'] }) {
  const longName = city.name.length >= 9;
  return (
    <section className="slide slide-cover" aria-label={`${city.name} cover`}>
      <div className="cover-eyebrow">
        <span className="kicker">{slide.eyebrow}</span>
        <span className="cover-dot" aria-hidden="true" />
      </div>

      <div className={`cover-name${longName ? ' is-long' : ''}`}>{city.name}</div>
      <div className="cover-region">
        {city.region} · {city.country}
      </div>

      <div className="cover-art" aria-hidden="true">
        <Motif pattern={city.pattern} />
      </div>

      <div className="cover-copy">
        <h1 className="cover-tagline">{slide.tagline}</h1>
        <div className="cover-bottom">
          <p>{slide.caption}</p>
          <div className="stamp">{slide.stamp}</div>
        </div>
      </div>

      <div className="cover-foot">
        <SourceLink ids={city.sourceIds} onOpenSources={onOpenSources} />
      </div>
    </section>
  );
}

function formatStat(slide: StatSlide): string {
  if (slide.raw || slide.prefix || slide.suffix) return String(slide.value);
  const rounded =
    slide.decimals !== undefined ? slide.value.toFixed(slide.decimals) : String(slide.value);
  if (Number.isInteger(slide.value) && Math.abs(slide.value) >= 1000) {
    return slide.value.toLocaleString('en-IN');
  }
  return rounded;
}

function Stat({ slide, onOpenSources }: { slide: StatSlide; onOpenSources: SlideActions['onOpenSources'] }) {
  const shown = formatStat(slide);
  const tone = slide.tone ?? 'default';
  const longAffix = (slide.suffix?.length ?? 0) > 3 || (slide.prefix?.length ?? 0) > 2;
  return (
    <section className={`slide slide-stat tone-${tone}`}>
      <div className="slide-kicker-row">
        <span className="kicker">{slide.kicker}</span>
        <ScopeChip scope={slide.scope} />
      </div>

      <div className="stat-body">
        <div
          className={`stat-number${shown.length >= 5 ? ' is-long' : ''}${longAffix ? ' has-long-suffix' : ''}`}
          aria-label={`${slide.prefix ?? ''}${shown}${slide.suffix ?? ''}`}
        >
          {slide.prefix && <span className="stat-affix">{slide.prefix}</span>}
          {shown}
          {slide.suffix && <span className="stat-affix stat-suffix">{slide.suffix}</span>}
        </div>
        <div className="stat-label">{slide.label}</div>
        {slide.detail && <p className="stat-detail">{slide.detail}</p>}
      </div>

      <div className="slide-foot">
        {slide.footnote && <p className="footnote">{slide.footnote}</p>}
        <SourceLink ids={slide.sourceIds} onOpenSources={onOpenSources} />
      </div>
    </section>
  );
}

function hexLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const channels = [0, 2, 4].map((offset) => {
    const value = parseInt(full.slice(offset, offset + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function readableBarAccent(city: City): string {
  const accent = hexLuminance(city.palette.accent);
  const paper = hexLuminance(city.palette.paper);
  const ratio = (Math.max(accent, paper) + 0.05) / (Math.min(accent, paper) + 0.05);
  return ratio < 2.6 ? '#17152A' : city.palette.accent;
}

function Bars({
  slide,
  city,
  onOpenSources,
}: {
  slide: BarsSlide;
  city: City;
  onOpenSources: SlideActions['onOpenSources'];
}) {
  const max = Math.max(...slide.items.map((item) => item.value), 1);
  return (
    <section className="slide slide-bars">
      <div className="slide-kicker-row">
        <span className="kicker">{slide.kicker}</span>
        <ScopeChip scope={slide.scope} />
      </div>

      <div className="bars-main">
        <h2 className="bars-title">{slide.title}</h2>

        <div
          className="bars-card"
          style={{ '--bar-accent': readableBarAccent(city) } as CSSProperties}
        >
          {slide.items.map((item, index) => (
            <div key={item.label} className={`bar-row${item.highlight ? ' is-highlight' : ''}`}>
              <div className="bar-head">
                <span className="bar-label">{item.label}</span>
                <span className="bar-value">
                  {item.value}
                  {slide.unit}
                </span>
              </div>
              <div className="bar-track" aria-hidden="true">
                <div
                  className="bar-fill"
                  style={{
                    ['--bar-w' as string]: `${Math.round((item.value / max) * 100)}%`,
                    animationDelay: `${120 + index * 110}ms`,
                  }}
                />
              </div>
            </div>
          ))}
          {slide.note && <p className="bars-card-note">{slide.note}</p>}
        </div>
      </div>

      <div className="slide-foot">
        {slide.footnote && <p className="footnote">{slide.footnote}</p>}
        <SourceLink ids={slide.sourceIds} onOpenSources={onOpenSources} />
      </div>
    </section>
  );
}

function Quote({ slide, onOpenSources }: { slide: QuoteSlide; onOpenSources: SlideActions['onOpenSources'] }) {
  return (
    <section className="slide slide-quote">
      <div className="slide-kicker-row">
        <span className="kicker">{slide.kicker}</span>
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
      </div>

      <div className="quote-main">
        <blockquote className="quote-text">{slide.text}</blockquote>

        <div className="quote-by">
          <span className="quote-avatar" aria-hidden="true">
            RA
          </span>
          <span className="quote-by-copy">
            <strong>Ritesh Agarwal</strong>
            <span>{slide.context ?? 'Founder & Group CEO, PRISM'}</span>
          </span>
        </div>
      </div>

      <div className="slide-foot">
        <ReceiptLink sourceId={slide.sourceId} onOpenSources={onOpenSources} />
      </div>
    </section>
  );
}

function Receipt({ slide, onOpenSources }: { slide: ReceiptSlide; onOpenSources: SlideActions['onOpenSources'] }) {
  const source = SOURCES[slide.sourceId];
  if (!source) return null;
  const isExcerpt = Boolean(slide.excerpt);
  const shownText = slide.excerpt ?? source.text;
  const lengthClass = shownText.length > 300 ? ' is-xl' : shownText.length > 240 ? ' is-long' : '';
  return (
    <section className="slide slide-receipt">
      <div className="receipt-main">
        <div className="receipt-paper">
          <div className="receipt-head">
            <span className="kicker">
              {slide.kicker ?? 'THE RECEIPT'}
              {isExcerpt ? ' · EXCERPT' : ''}
            </span>
            <Icon name="receipt" size={20} />
          </div>
          <div className="receipt-meta">
            <span>@riteshagar</span>
            <span>
              {source.dateLabel}
              {source.timeLabel ? ` · ${source.timeLabel}` : ''}
            </span>
          </div>
          <p className={`receipt-text${lengthClass}`}>{shownText}</p>
          <div className="receipt-metrics">
            <div>
              <strong>{count(source.likes)}</strong>
              <span>likes</span>
            </div>
            <div>
              <strong>{count(source.retweets)}</strong>
              <span>reposts</span>
            </div>
            <div>
              <strong>{count(source.replies)}</strong>
              <span>replies</span>
            </div>
          </div>
          {source.tag && <div className="receipt-tag">{source.tag}</div>}
        </div>

        {slide.note && <p className="receipt-note">{slide.note}</p>}
      </div>

      <div className="slide-foot">
        <p className="footnote">Post metrics above are from X at retrieval (Dec 31, 2026, 7:14 pm IST) — not company business figures.</p>
        <ReceiptLink sourceId={slide.sourceId} onOpenSources={onOpenSources} />
      </div>
    </section>
  );
}

function Note({ slide, onOpenSources }: { slide: NoteSlide; onOpenSources: SlideActions['onOpenSources'] }) {
  const tone = slide.tone ?? 'default';
  return (
    <section className={`slide slide-note tone-${tone}`}>
      <div className="slide-kicker-row">
        <span className="kicker">{slide.kicker}</span>
        {slide.scope && <ScopeChip scope={slide.scope} />}
      </div>

      <div className="note-main">
        {slide.big && <div className="note-big">{slide.big}</div>}
        <h2 className="note-title">{slide.title}</h2>
        <p className="note-body">{slide.body}</p>

        {slide.bullets && (
          <ul className="note-bullets">
            {slide.bullets.map((bullet) => (
              <li key={bullet}>
                <span aria-hidden="true">↗</span>
                {bullet}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="slide-foot">
        {slide.sourceIds && slide.sourceIds.length > 0 && (
          <SourceLink ids={slide.sourceIds} onOpenSources={onOpenSources} />
        )}
      </div>
    </section>
  );
}

function Share({
  slide,
  city,
  actions,
}: {
  slide: ShareSlide;
  city: City;
  actions: SlideActions;
}) {
  return (
    <section className="slide slide-share">
      <div className="share-head">
        <span className="kicker">{slide.kicker}</span>
        <div className="share-motif" aria-hidden="true">
          <Motif pattern={city.pattern} />
        </div>
      </div>

      <div className="share-copy">
        <h2 className="share-title">{slide.title}</h2>
        <p className="share-body">{slide.body}</p>
      </div>

      <div className="share-actions">
        <button type="button" className="share-button share-button-primary" onClick={actions.onShare}>
          <Icon name="share" size={19} />
          <span>Share the recap card</span>
        </button>
        <button type="button" className="share-button share-button-ghost" onClick={actions.onPost}>
          <span>Post {city.name} on X</span>
          <Icon name="arrow-up-right" size={18} />
        </button>
      </div>

      {actions.nextCity && actions.onNextCity && (
        <button type="button" className="next-city" onClick={actions.onNextCity}>
          <span className="next-city-copy">
            <span className="kicker">NEXT CITY</span>
            <strong>{actions.nextCity.name}</strong>
          </span>
          <span className="next-city-arrow" aria-hidden="true">
            <Icon name="arrow-right" size={20} />
          </span>
        </button>
      )}

      <div className="slide-foot">
        {slide.sourceIds && slide.sourceIds.length > 0 && (
          <SourceLink ids={slide.sourceIds} onOpenSources={actions.onOpenSources} />
        )}
      </div>
    </section>
  );
}

export function SlideView({ slide, city, ...actions }: SlideViewProps): ReactNode {
  switch (slide.type) {
    case 'cover':
      return <Cover slide={slide} city={city} onOpenSources={actions.onOpenSources} />;
    case 'stat':
      return <Stat slide={slide} onOpenSources={actions.onOpenSources} />;
    case 'bars':
      return <Bars slide={slide} city={city} onOpenSources={actions.onOpenSources} />;
    case 'quote':
      return <Quote slide={slide} onOpenSources={actions.onOpenSources} />;
    case 'receipt':
      return <Receipt slide={slide} onOpenSources={actions.onOpenSources} />;
    case 'note':
      return <Note slide={slide} onOpenSources={actions.onOpenSources} />;
    case 'share':
      return <Share slide={slide} city={city} actions={actions} />;
  }
}

export type { City };
