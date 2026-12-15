'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import '@/styles/app-banners.css';

/**
 * StocksPK app banners — a swipeable carousel on the home page.
 *
 * Rendered as an <aside> on purpose: the editor's saved edits are keyed by nth-of-type
 * position (see CONTRIBUTING.md), and no other top-level element of the home page is an
 * <aside>, so adding it shifts no existing key. Keep it an <aside>, and keep it
 * directly inside HomePage's fragment (never wrapped in a div).
 *
 * The banner text and store badges are baked into the images. To make a banner a link,
 * give it an `href`.
 */
type Banner = { src: string; alt: string; width: number; height: number; href?: string };

const BANNERS: Banner[] = [
  {
    src: '/assets/img/stockspk-learning.webp',
    alt: 'StocksPK — from days to minutes, a smarter way to access the stock market. Capital Market Learning Program. Scan to download the StocksPK app.',
    width: 1920,
    height: 976,
  },
  {
    src: '/assets/img/stockspk-investors.webp',
    alt: 'StocksPK — built for a new generation of investors. Download the StocksPK app from Google Play or the App Store.',
    width: 1280,
    height: 651,
  },
];

const AUTOPLAY_MS = 6500;

export default function AppBanners() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = BANNERS.length;

  const goTo = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const next = (i + count) % count;
      el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
      setIndex(next);
    },
    [count],
  );

  // keep the dots in step with finger swipes / trackpad scrolling
  const onScroll = () => {
    const el = track.current;
    if (!el || !el.clientWidth) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== index) setIndex(i);
  };

  // autoplay: off for reduced motion, on hover/focus/touch, and in background tabs
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) goTo(index + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, index, goTo]);

  return (
    <aside className="sec sec-sm appb" aria-roledescription="carousel" aria-label="StocksPK app">
      <div
        className="appb-frame imgwrap rv"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
      >
        <div className="appb-track" ref={track} onScroll={onScroll} tabIndex={0}>
          {BANNERS.map((b, i) => {
            const img = (
              <img
                src={b.src}
                alt={b.alt}
                width={b.width}
                height={b.height}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
              />
            );
            return (
              <div
                className="appb-slide"
                key={b.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={i !== index}
              >
                {b.href ? (
                  <a href={b.href} target="_blank" rel="noopener noreferrer">
                    {img}
                  </a>
                ) : (
                  img
                )}
              </div>
            );
          })}
        </div>

        <button type="button" className="appb-arrow appb-prev" aria-label="Previous banner" onClick={() => goTo(index - 1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" className="appb-arrow appb-next" aria-label="Next banner" onClick={() => goTo(index + 1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div className="appb-dots">
          {BANNERS.map((b, i) => (
            <button
              type="button"
              key={b.src}
              className={i === index ? 'on' : undefined}
              aria-label={`Show banner ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}
