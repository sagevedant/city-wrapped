import { useEffect, useRef, useState } from 'react';
import { SOURCES } from '../data';
import type { City } from '../data/types';
import {
  buildPostText,
  cityUrl,
  downloadDataUrl,
  makeShareCard,
  shareCardFile,
  xIntentUrl,
} from '../lib/share';
import { Icon } from './Icons';

function useEscape(onClose: () => void) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);
}

export function SourceDrawer({
  ids,
  city,
  onClose,
}: {
  ids: string[];
  city: City;
  onClose: () => void;
}) {
  useEscape(onClose);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const sources = ids.map((id) => SOURCES[id]).filter(Boolean);

  return (
    <div
      className="overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="drawer" role="dialog" aria-modal="true" aria-label="The receipts">
        <div className="drawer-grab" aria-hidden="true" />
        <header className="drawer-head">
          <div>
            <span className="kicker">THE RECEIPTS · {city.name.toUpperCase()}</span>
            <h2>Every number has a paper trail.</h2>
          </div>
          <button ref={closeRef} type="button" className="round-button" onClick={onClose} aria-label="Close receipts">
            <Icon name="close" size={20} />
          </button>
        </header>

        <div className="drawer-body">
          {sources.map((source) => (
            <article key={source.id} className="drawer-source">
              <div className="drawer-source-meta">
                <span className="drawer-avatar" aria-hidden="true">
                  RA
                </span>
                <div>
                  <strong>Ritesh Agarwal</strong>
                  <span>
                    @riteshagar · {source.dateLabel}
                    {source.timeLabel ? ` · ${source.timeLabel}` : ''}
                  </span>
                </div>
                {source.tag && <span className="drawer-tag">{source.tag}</span>}
              </div>
              <p className="drawer-text">{source.text}</p>
              <div className="drawer-source-foot">
                <span className="drawer-counts">
                  {source.likes.toLocaleString('en-IN')} likes · {source.retweets.toLocaleString('en-IN')} reposts ·{' '}
                  {source.replies.toLocaleString('en-IN')} replies
                </span>
                <a
                  className="drawer-open"
                  href={source.url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Open on X <Icon name="arrow-up-right" size={15} />
                </a>
              </div>
            </article>
          ))}

          <p className="drawer-note">
            Figures are quoted as Ritesh stated them in his #Checkin2027 posts, all published on Dec 31, 2026.
            Counts are from X at retrieval on Dec 31, 2026 (7:14 pm IST) and move over time.
            This is an unofficial fan project — not affiliated with OYO, PRISM or Ritesh Agarwal.
          </p>
        </div>
      </section>
    </div>
  );
}

type Toast = { kind: 'ok' | 'warn'; message: string } | null;

export function ShareModal({ city, onClose }: { city: City; onClose: () => void }) {
  useEscape(onClose);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [toast, setToast] = useState<Toast>(null);
  const [copied, setCopied] = useState(false);

  const postText = buildPostText(city);
  const url = cityUrl(city);
  const filename = `city-wrapped-${city.slug}.png`;
  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    closeRef.current?.focus();
    let alive = true;
    makeShareCard(city)
      .then((result) => {
        if (alive) setDataUrl(result);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
    };
  }, [city]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleDownload = () => {
    if (!dataUrl) return;
    downloadDataUrl(dataUrl, filename);
    setToast({ kind: 'ok', message: 'Recap card saved. Attach it to your post on X.' });
  };

  const handleNativeShare = async () => {
    if (!dataUrl) return;
    const result = await shareCardFile(
      dataUrl,
      filename,
      `${city.name} — City Wrapped`,
      buildPostText(city),
    );
    if (result === 'unsupported') {
      setToast({ kind: 'warn', message: 'Native sharing is not available here — download the PNG instead.' });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setToast({ kind: 'ok', message: 'Link copied.' });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setToast({ kind: 'warn', message: 'Could not copy the link. Copy it from the address bar.' });
    }
  };

  return (
    <div
      className="overlay overlay-center"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="share-modal" role="dialog" aria-modal="true" aria-label={`Share ${city.name}'s Wrapped`}>
        <header className="share-modal-head">
          <div>
            <span className="kicker">SHARE THE RECAP</span>
            <h2>{city.name}, ready for the feed.</h2>
          </div>
          <button ref={closeRef} type="button" className="round-button" onClick={onClose} aria-label="Close share sheet">
            <Icon name="close" size={20} />
          </button>
        </header>

        <div className="share-preview">
          {dataUrl ? (
            <img src={dataUrl} alt={`${city.name} City Wrapped recap card`} width={1080} height={1350} />
          ) : failed ? (
            <div className="share-preview-fallback">
              <strong>Could not draw the card in this browser.</strong>
              <span>You can still share the link to {city.name}&apos;s Wrapped.</span>
            </div>
          ) : (
            <div className="share-preview-loading">
              <span className="spinner" aria-hidden="true" />
              <span>Printing your card…</span>
            </div>
          )}
        </div>

        <div className="share-modal-actions">
          <button
            type="button"
            className="solid-button"
            onClick={handleDownload}
            disabled={!dataUrl}
          >
            <Icon name="download" size={18} />
            <span>Download PNG</span>
          </button>
          {canNativeShare && (
            <button
              type="button"
              className="outline-button"
              onClick={handleNativeShare}
              disabled={!dataUrl}
            >
              <Icon name="share" size={18} />
              <span>Share…</span>
            </button>
          )}
          <a
            className="outline-button"
            href={xIntentUrl(postText, url)}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => {
              if (dataUrl) {
                setToast({ kind: 'ok', message: 'Attach your downloaded PNG to the post on X.' });
              }
            }}
          >
            <span>Post on X</span>
            <Icon name="arrow-up-right" size={17} />
          </a>
        </div>

        <div className="share-link-row">
          <span className="share-link-label">Link to this city</span>
          <code>{url.replace(/^https?:\/\//, '')}</code>
          <button type="button" className="copy-button" onClick={handleCopy}>
            <Icon name={copied ? 'check' : 'copy'} size={15} />
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <p className="share-modal-hint">
          {canNativeShare
            ? 'Share… opens your phone’s share sheet with the PNG attached. On X, you can also download the PNG and attach it to your post.'
            : 'X needs the image attached separately: download the PNG, then post on X with the card attached.'}
        </p>

        {toast && (
          <div className={`toast toast-${toast.kind}`} role="status">
            <Icon name={toast.kind === 'ok' ? 'check' : 'receipt'} size={16} />
            <span>{toast.message}</span>
          </div>
        )}
      </section>
    </div>
  );
}
