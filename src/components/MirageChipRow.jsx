'use client';

import { useEffect, useRef, useState } from 'react';

const FADE_MAP = {
  plum: { r: 16, g: 11, b: 28 },
  aubergine: { r: 22, g: 15, b: 41 },
  obsidian: { r: 10, g: 6, b: 20 },
};

function makeStops({ r, g, b }, dir) {
  return `linear-gradient(${dir}, rgba(${r},${g},${b},0) 0%, rgba(${r},${g},${b},0.08) 22%, rgba(${r},${g},${b},0.34) 48%, rgba(${r},${g},${b},0.72) 72%, rgba(${r},${g},${b},0.94) 88%, rgba(${r},${g},${b},1) 100%)`;
}

/**
 * Interactive single-row sideways-scrolling chip strip with 6-stop Optical Mirage Fade:
 * - Desktop mouse click-and-drag scrolling (cursor-grab / cursor-grabbing)
 * - Desktop mouse-wheel vertical-to-horizontal scroll when hovering overflowing chips
 * - Native mobile/trackpad touch swipe
 * - Dynamic left & right edge fades that vanish cleanly at scroll edges
 */
export default function MirageChipRow({
  children,
  bg = 'plum',
  className = '',
  trackClassName = 'gap-2.5',
}) {
  const scrollerRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [dragging, setDragging] = useState(false);

  const color = FADE_MAP[bg] || FADE_MAP.plum;

  function syncEdges() {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(maxScroll - el.scrollLeft > 4);
  }

  useEffect(() => {
    syncEdges();
    const el = scrollerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(syncEdges);
    ro.observe(el);
    return () => ro.disconnect();
  }, [children]);

  function onMouseDown(e) {
    const el = scrollerRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;
    dragRef.current = {
      active: true,
      startX: e.pageX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    setDragging(true);
  }

  function onMouseMove(e) {
    const d = dragRef.current;
    const el = scrollerRef.current;
    if (!d.active || !el) return;
    const dx = e.pageX - d.startX;
    if (Math.abs(dx) > 4) d.moved = true;
    if (d.moved) {
      e.preventDefault();
      el.scrollLeft = d.startScroll - dx;
      syncEdges();
    }
  }

  function endDrag() {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
  }

  function onClickCapture(e) {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current.moved = false;
    }
  }

  function onWheel(e) {
    const el = scrollerRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      const next = el.scrollLeft + e.deltaY;
      const max = el.scrollWidth - el.clientWidth;
      if (
        (e.deltaY > 0 && el.scrollLeft < max - 1) ||
        (e.deltaY < 0 && el.scrollLeft > 1)
      ) {
        e.preventDefault();
        el.scrollLeft = Math.max(0, Math.min(max, next));
        syncEdges();
      }
    }
  }

  return (
    <div className={`relative max-w-full ${className}`}>
      <div
        ref={scrollerRef}
        onScroll={syncEdges}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onClickCapture={onClickCapture}
        onWheel={onWheel}
        className={`no-scrollbar flex flex-nowrap items-center overflow-x-auto select-none ${
          canLeft || canRight ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : ''
        } ${canRight ? 'pr-14 sm:pr-20' : ''} ${trackClassName}`}
      >
        {children}
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 transition-opacity duration-300 ${
          canLeft ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ background: makeStops(color, 'to left') }}
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 transition-opacity duration-300 ${
          canRight ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ background: makeStops(color, 'to right') }}
      />
    </div>
  );
}
