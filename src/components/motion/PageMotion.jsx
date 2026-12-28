'use client';

import { useEffect, useRef } from 'react';

export default function PageMotion({ children }) {
  const scope = useRef(null);

  useEffect(() => {
    let disposed = false;
    let media;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (disposed || !scope.current) return;
        gsap.registerPlugin(ScrollTrigger);
        media = gsap.matchMedia();

        media.add(
          '(prefers-reduced-motion: no-preference)',
          () => {
            const root = scope.current;
            const animatedSet = new Set();

            // 1. HERO: Coordinated backdrop sweep + staggered editorial copy + right bento entrance
            const heroSection = root.querySelector('#top');
            const heroBg = root.querySelector('[data-hero-bg]');
            const heroCopy = root.querySelectorAll('[data-hero-copy] > *');
            const heroBento = root.querySelectorAll('[data-hero-bento] > *');
            const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            if (heroBg) {
              animatedSet.add(heroBg);
              heroTl.fromTo(
                heroBg,
                { scale: 1.07, opacity: 0.3 },
                { scale: 1, opacity: 1, duration: 1.1, clearProps: 'transform' },
                0
              );
            }
            if (heroCopy.length) {
              heroCopy.forEach((el) => animatedSet.add(el));
              heroTl.fromTo(
                heroCopy,
                { y: 24, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.68,
                  stagger: 0.08,
                  clearProps: 'transform,opacity',
                },
                0.06
              );
            }
            if (heroBento.length) {
              heroBento.forEach((el) => animatedSet.add(el));
              heroTl.fromTo(
                heroBento,
                { y: 28, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.72,
                  stagger: 0.1,
                  clearProps: 'transform,opacity',
                },
                0.14
              );
            }

            // 2. CREATIVE NUMBER COUNT-UP (preserves exact static SSR HTML pre-JS for SEO)
            root.querySelectorAll('[data-count-to]').forEach((el) => {
              const target = parseFloat(el.getAttribute('data-count-to') || '0');
              const prefix = el.getAttribute('data-count-prefix') || '';
              const suffix = el.getAttribute('data-count-suffix') || '';
              const decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
              const useComma = el.getAttribute('data-count-comma') === 'true';
              const obj = { val: 0 };

              gsap.to(obj, {
                val: target,
                duration: 1.1,
                ease: 'power2.out',
                scrollTrigger: { trigger: el, start: 'top 90%', once: true },
                onUpdate: () => {
                  const numStr =
                    decimals > 0
                      ? obj.val.toFixed(decimals)
                      : Math.round(obj.val).toString();
                  const formatted = useComma
                    ? Number(numStr).toLocaleString('en-US', {
                        minimumFractionDigits: decimals,
                        maximumFractionDigits: decimals,
                      })
                    : numStr;
                  el.textContent = `${prefix}${formatted}${suffix}`;
                },
              });
            });

            // 3. STAGGERED CARD / STEP / GRID REVEALS (IN & OUT scroll motion)
            root.querySelectorAll('[data-reveal-grid]').forEach((grid) => {
              const items = Array.from(grid.children || []);
              if (!items.length) return;
              items.forEach((el) => animatedSet.add(el));
              gsap.fromTo(
                items,
                { y: 26, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.62,
                  stagger: 0.07,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                  scrollTrigger: {
                    trigger: grid,
                    start: 'top 88%',
                    toggleActions: 'play none none reverse',
                  },
                }
              );
            });

            // 4. MASKED HEADING REVEALS (IN & OUT)
            root.querySelectorAll('[data-mask-heading]').forEach((h) => {
              animatedSet.add(h);
              gsap.fromTo(
                h,
                { clipPath: 'inset(0 0 100% 0)', y: 14, opacity: 0 },
                {
                  clipPath: 'inset(0 0 0% 0)',
                  y: 0,
                  opacity: 1,
                  duration: 0.68,
                  ease: 'power3.out',
                  clearProps: 'clipPath,transform,opacity',
                  scrollTrigger: {
                    trigger: h,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse',
                  },
                }
              );
            });

            // 5. SVG TREND ARROW DRAW-IN (curved ↗ boost sparkline)
            root.querySelectorAll('[data-draw-line]').forEach((path) => {
              try {
                const len = path.getTotalLength();
                gsap.fromTo(
                  path,
                  { strokeDasharray: len, strokeDashoffset: len },
                  {
                    strokeDashoffset: 0,
                    duration: 0.95,
                    ease: 'power2.out',
                    clearProps: 'strokeDasharray,strokeDashoffset',
                    scrollTrigger: {
                      trigger: path,
                      start: 'top 90%',
                      toggleActions: 'play none none reverse',
                    },
                  }
                );
              } catch {}
            });

            // 6. PROPORTIONAL HORIZONTAL BAR WAVE
            root.querySelectorAll('[data-bar-fill]').forEach((bar) => {
              gsap.fromTo(
                bar,
                { scaleX: 0, transformOrigin: 'left center' },
                {
                  scaleX: 1,
                  duration: 0.82,
                  ease: 'power3.out',
                  clearProps: 'transform',
                  scrollTrigger: {
                    trigger: bar,
                    start: 'top 92%',
                    toggleActions: 'play none none reverse',
                  },
                }
              );
            });

            // 7. HORIZONTAL SLIDE-IN PANELS (IN & OUT)
            root.querySelectorAll('[data-slide-x]').forEach((panel) => {
              animatedSet.add(panel);
              const dir = panel.getAttribute('data-slide-x') === 'left' ? -26 : 26;
              gsap.fromTo(
                panel,
                { x: dir, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.7,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                  scrollTrigger: {
                    trigger: panel,
                    start: 'top 88%',
                    toggleActions: 'play none none reverse',
                  },
                }
              );
            });

            // 8. UNIVERSAL IN & OUT ANIMATION FOR EVERY REMAINING KICKER, SUBHEADING, PARAGRAPH, TABLE WRAPPER & FOOTER BLOCK
            const universalEls = root.querySelectorAll(
              '[data-reveal-item], section:not(#top) h2, section:not(#top) h3, section:not(#top) p.prose-justified, section:not(#top) .hairline-gold, footer > div > div'
            );
            universalEls.forEach((el) => {
              if (
                animatedSet.has(el) ||
                (heroSection && heroSection.contains(el)) ||
                el.closest('[data-reveal-grid]') ||
                el.closest('[data-slide-x]') ||
                (el.parentElement && el.parentElement.closest('[data-reveal-item]'))
              ) {
                return;
              }
              animatedSet.add(el);
              gsap.fromTo(
                el,
                { y: 18, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.56,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 92%',
                    toggleActions: 'play none none reverse',
                  },
                }
              );
            });

            // 9. FULL-BLEED SECTION BACKDROP PARALLAX
            root.querySelectorAll('[data-parallax-bg]').forEach((bg) => {
              gsap.fromTo(
                bg,
                { yPercent: -6 },
                {
                  yPercent: 6,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: bg.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                }
              );
            });
          },
          scope
        );
      }
    );

    return () => {
      disposed = true;
      media?.revert();
    };
  }, []);

  return (
    <div ref={scope} className="motion-page">
      {children}
    </div>
  );
}
