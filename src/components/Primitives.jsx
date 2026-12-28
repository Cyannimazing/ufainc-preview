'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Info, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import MirageChipRow from './MirageChipRow';

/**
 * Renders body text with an exact Royal Violet underlined inline anchor if present.
 */
export function TextWithAnchor({ text, anchor, href = '#' }) {
  if (!anchor || !text || !text.includes(anchor)) {
    return <>{text}</>;
  }
  const idx = text.indexOf(anchor);
  const before = text.slice(0, idx);
  const after = text.slice(idx + anchor.length);
  return (
    <>
      {before}
      <a
        href={href}
        className="text-violetLink underline decoration-violetLink/80 underline-offset-4 hover:text-gold transition-colors font-medium"
      >
        {anchor}
      </a>
      {after}
    </>
  );
}

/**
 * Liquid bidirectional IN & OUT animated 3-line alpha-fade clamp with Read more / Show less toggle.
 * Animates exact pixel height smoothly on BOTH expand AND collapse (zero snapping from -webkit-line-clamp!).
 */
export function ReadMoreClamp({
  text,
  anchor,
  anchorHref,
  className = '',
  justified = true,
  compact = false,
  defaultExpanded = false,
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const contentRef = useRef(null);
  const [fullHeight, setFullHeight] = useState(260);
  const [needsClamp, setNeedsClamp] = useState(true);
  const shouldJustify = justified && text && text.length > 105;
  const COLLAPSED_PX = compact ? 66 : 82; // ~3 lines for compact card copy or standard body copy

  useEffect(() => {
    const measure = () => {
      if (!contentRef.current) return;
      const h = contentRef.current.scrollHeight;
      setFullHeight(h + 6);
      setNeedsClamp(h > COLLAPSED_PX + 10);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [text, COLLAPSED_PX]);

  const isCollapsed = needsClamp && !expanded;

  return (
    <div data-reveal-item className={className}>
      <div
        className="relative overflow-hidden transition-[max-height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          maxHeight: isCollapsed ? `${COLLAPSED_PX}px` : `${fullHeight}px`,
          WebkitMaskImage: isCollapsed
            ? 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.16) 100%)'
            : 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 100%)',
          maskImage: isCollapsed
            ? 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.16) 100%)'
            : 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 100%)',
        }}
      >
        <p
          ref={contentRef}
          className={`${
            compact
              ? 'text-[13.5px] leading-[1.62]'
              : 'text-[15px] md:text-[16px] leading-[1.72]'
          } text-muted ${shouldJustify ? 'prose-justified' : ''}`}
        >
          <TextWithAnchor text={text} anchor={anchor} href={anchorHref} />
        </p>
      </div>
      {needsClamp ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-1.5 inline-flex items-center gap-1 text-[12.5px] font-semibold text-gold hover:text-goldLight transition-colors focus:outline-none group"
          aria-expanded={expanded}
        >
          <span>{expanded ? 'Show less' : 'Read more'}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
              expanded ? 'rotate-180' : 'rotate-0 group-hover:translate-y-0.5'
            }`}
          />
        </button>
      ) : null}
    </div>
  );
}

/**
 * Clean architectural hairline divider (zero diamonds, zero stars).
 */
export function SectionDivider({ className = '' }) {
  return <div className={`hairline-gold w-full ${className}`} aria-hidden="true" />;
}

/**
 * Editorial kicker / tag row with Lucide icon.
 */
export function SectionKicker({ icon: Icon, label, tone = 'gold' }) {
  const toneClass =
    tone === 'coral'
      ? 'text-coral'
      : tone === 'mint'
      ? 'text-mint'
      : tone === 'violet'
      ? 'text-violetLink'
      : 'text-gold';
  return (
    <div
      data-reveal-item
      className={`inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] ${toneClass}`}
    >
      {Icon ? <Icon className="w-3.5 h-3.5 shrink-0" /> : null}
      <span>{label}</span>
    </div>
  );
}

/**
 * Re-export interactive MirageChipRow under MirageScrollTrack with Plum/Aubergine mapping.
 */
export function MirageScrollTrack({
  children,
  fadeFrom = '#100B1C',
  className = '',
  trackClassName = 'gap-2.5',
}) {
  const bg =
    fadeFrom.toLowerCase() === '#160f29'
      ? 'aubergine'
      : fadeFrom.toLowerCase() === '#0a0614'
      ? 'obsidian'
      : 'plum';
  return (
    <MirageChipRow bg={bg} className={className} trackClassName={trackClassName}>
      {children}
    </MirageChipRow>
  );
}

/**
 * Hero KPI Tile with inline info trigger and smooth IN & OUT animated floating tooltip + caret.
 */
export function KpiTooltipTile({
  icon: Icon,
  val,
  countTo = null,
  countSuffix = '',
  countComma = false,
  label,
  sub,
  tip,
  accent = 'gold',
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const iconColor =
    accent === 'coral'
      ? 'text-coral'
      : accent === 'mint'
      ? 'text-mint'
      : accent === 'violet'
      ? 'text-violetLink'
      : 'text-gold';

  return (
    <div
      ref={ref}
      className="relative group"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="py-2.5 border-t border-hairline/80 transition-colors duration-300 group-hover:border-gold/55">
        <div className="flex items-center gap-2">
          {Icon ? (
            <Icon
              className={`w-4 h-4 shrink-0 ${iconColor} transition-transform duration-300 group-hover:scale-110`}
            />
          ) : null}
          <span
            {...(countTo !== null
              ? {
                  'data-count-to': countTo,
                  'data-count-suffix': countSuffix,
                  'data-count-comma': countComma ? 'true' : 'false',
                }
              : {})}
            className="text-[22px] sm:text-[26px] font-bold tracking-tight text-ink leading-none"
          >
            {val}
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={`More info about ${label}`}
            aria-expanded={open}
            className="inline-flex items-center justify-center text-dim hover:text-gold transition-colors focus:outline-none"
          >
            <Info className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="mt-1.5 text-[13px] font-medium text-gold/95 leading-snug">{label}</div>
        {sub ? <div className="text-[11.5px] text-dim leading-snug mt-0.5">{sub}</div> : null}
      </div>

      {/* Smooth IN & OUT Floating Tooltip Popover */}
      {tip ? (
        <div
          role="tooltip"
          aria-hidden={!open}
          className={`z-40 absolute left-0 bottom-full mb-2.5 w-64 sm:w-72 rounded-xl bg-obsidian/95 border border-gold/45 p-3.5 shadow-2xl shadow-black/70 backdrop-blur-md transition-all duration-200 ease-out origin-bottom-left ${
            open
              ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
              : 'opacity-0 translate-y-2 scale-95 pointer-events-none'
          }`}
        >
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold mb-1">
            {label}
          </div>
          <p className="text-[12.5px] leading-[1.55] text-muted">{tip}</p>
          <div
            className="absolute left-6 -bottom-1.5 w-3 h-3 bg-obsidian border-r border-b border-gold/45 rotate-45"
            aria-hidden="true"
          />
        </div>
      ) : null}
    </div>
  );
}

/**
 * Clean editorial table matching Figma Amethyst header + hairline rows.
 */
export function DataTable({
  headers,
  rows,
  caption,
  highlightCol = 0,
  badgeCol = -1,
  dotColors = null,
  compact = false,
  className = '',
}) {
  return (
    <div
      data-slide-x
      className={`rounded-2xl border border-hairline bg-aubergine/80 overflow-hidden transition-colors duration-300 hover:border-hairlineHi ${className}`}
    >
      <div className="overflow-x-auto overflow-y-hidden">
        <table
          className={`w-full text-left border-collapse ${
            compact ? 'min-w-[460px]' : 'min-w-[600px]'
          }`}
        >
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead>
            <tr className="bg-amethyst border-b border-gold/30">
              {headers.map((h, i) => (
                <th
                  key={i}
                  scope="col"
                  className={`${
                    compact ? 'px-3.5 py-3 text-[10px]' : 'px-5 py-3.5 text-[11px]'
                  } font-semibold uppercase tracking-[0.1em] text-gold`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline/75">
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="hover:bg-amethyst/50 transition-colors duration-200 align-top"
              >
                {row.map((cell, cIdx) => {
                  const isBadge = cIdx === badgeCol;
                  const isStrong = cIdx === highlightCol;
                  const dotColor = dotColors && cIdx === 0 ? dotColors[rIdx % dotColors.length] : null;
                  return (
                    <td
                      key={cIdx}
                      className={`${
                        compact
                          ? 'px-3.5 py-3 text-[12.5px] leading-[1.55]'
                          : 'px-5 py-3.5 text-[13.5px] sm:text-[14px] leading-[1.6]'
                      } ${isStrong ? 'font-semibold text-ink' : 'text-muted'}`}
                    >
                      {dotColor ? (
                        <span className="inline-flex items-center gap-2.5">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: dotColor }}
                          />
                          <span>{cell}</span>
                        </span>
                      ) : isBadge ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold bg-amethystHi border border-hairlineHi text-goldLight whitespace-nowrap">
                          {cell}
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Paginated editorial table with interactive MirageChipRow filters & animated page swap.
 */
export function PaginatedTable({
  headers,
  rows,
  pageSize = 5,
  itemLabel = 'entries',
  filters = null,
  filterCol = 0,
  badgeCol = -1,
  fadeFrom = '#100B1C',
  className = '',
}) {
  const [activeFilter, setActiveFilter] = useState(filters ? filters[0] : 'All');
  const [page, setPage] = useState(1);

  const filtered =
    !filters || activeFilter === filters[0]
      ? rows
      : rows.filter((r) =>
          String(r[filterCol] || '')
            .toLowerCase()
            .includes(activeFilter.toLowerCase())
        );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const pageRows = filtered.slice(start, start + pageSize);

  const handleFilter = (f) => {
    setActiveFilter(f);
    setPage(1);
  };

  return (
    <div data-reveal-item className={className}>
      {filters ? (
        <MirageScrollTrack fadeFrom={fadeFrom} className="mb-4">
          {filters.map((f) => {
            const active = f === activeFilter;
            return (
              <button
                key={f}
                type="button"
                onClick={() => handleFilter(f)}
                className={`shrink-0 px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 whitespace-nowrap ${
                  active
                    ? 'bg-gold-metallic text-obsidian shadow-md shadow-gold/20 scale-[1.02]'
                    : 'bg-amethyst/75 text-muted border border-hairline hover:border-gold/50 hover:text-ink'
                }`}
              >
                {f}
              </button>
            );
          })}
        </MirageScrollTrack>
      ) : null}

      <div className="rounded-2xl border border-hairline bg-aubergine/80 overflow-hidden transition-colors duration-300 hover:border-hairlineHi">
        <div className="overflow-x-auto overflow-y-hidden no-scrollbar">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-amethyst border-b border-gold/30">
                {headers.map((h, i) => (
                  <th
                    key={i}
                    scope="col"
                    className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody
              key={`${activeFilter}-${safePage}`}
              className="divide-y divide-hairline/75 animate-fade-in"
            >
              {pageRows.length > 0 ? (
                pageRows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="hover:bg-amethyst/50 transition-colors duration-200 align-top"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-5 py-3.5 text-[13.5px] sm:text-[14px] leading-[1.6] ${
                          cIdx === 0 ? 'font-semibold text-ink' : 'text-muted'
                        }`}
                      >
                        {cIdx === badgeCol ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold bg-amethystHi border border-hairlineHi text-goldLight whitespace-nowrap">
                            {cell}
                          </span>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={headers.length}
                    className="px-5 py-8 text-center text-[14px] text-dim"
                  >
                    No listed {itemLabel} match &quot;{activeFilter}&quot; in the current schedule.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 ? (
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-obsidian/55 border-t border-hairline">
            <span className="text-[12.5px] text-dim">
              Showing {start + 1}-{Math.min(start + pageSize, filtered.length)} of{' '}
              {filtered.length} {itemLabel}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12.5px] font-medium bg-amethyst border border-hairline text-muted hover:text-ink hover:border-gold/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pNum) => (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => setPage(pNum)}
                  className={`w-8 h-8 rounded-lg text-[12.5px] font-semibold transition-all duration-200 ${
                    pNum === safePage
                      ? 'bg-gold-metallic text-obsidian scale-105'
                      : 'bg-amethyst border border-hairline text-muted hover:text-ink hover:border-gold/50'
                  }`}
                >
                  {pNum}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12.5px] font-medium bg-amethyst border border-hairline text-muted hover:text-ink hover:border-gold/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
