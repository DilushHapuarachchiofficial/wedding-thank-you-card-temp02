import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SWANS_BG_DESKTOP, SWANS_BG_MOBILE } from '../constants/assets';
import { GoldMotes } from './GoldMotes';

/**
 * Stage 3: Distinct cinematic editorial "Love and Thanks" reveal over
 * fine-art watercolor white swans forming a heart on shimmering blush-champagne water.
 * Typography rests gracefully in the luminous upper sky so the swans remain
 * completely unobstructed and breathtaking.
 */
export function LoveThanksReveal({
  active,
  isRevealing = true,
  reducedMotion,
  onComplete,
}) {
  const rootRef = useRef(null);
  const silkRef = useRef(null);
  const swansImgRef = useRef(null);
  const rayRef = useRef(null);
  const stageRef = useRef(null);
  const emblemRef = useRef(null);
  const ringRef = useRef(null);
  const loveRef = useRef(null);
  const ribbonLeftRef = useRef(null);
  const ribbonRightRef = useRef(null);
  const andBadgeRef = useRef(null);
  const thanksRef = useRef(null);
  const footerLineRef = useRef(null);

  // Mount swan painting immediately during intro parting (zero blank gap!)
  useEffect(() => {
    if (!active) return undefined;
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(silkRef.current, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        silkRef.current,
        { opacity: 0.85 },
        { opacity: 1, duration: 1.1, ease: 'power2.out' }
      );
      gsap.fromTo(
        swansImgRef.current,
        { scale: 1.07 },
        { scale: 1.0, duration: 6.2, ease: 'sine.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [active, reducedMotion]);

  // Animate "LOVE and Thanks" typography once the floral curtain parts halfway
  useEffect(() => {
    if (!active || !isRevealing) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => onComplete?.(),
      });

      if (reducedMotion) {
        tl.fromTo(
          stageRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.9, ease: 'power2.out' }
        )
          .to({}, { duration: 2.4 })
          .to(stageRef.current, {
            opacity: 0,
            duration: 0.7,
            ease: 'power2.inOut',
          });
        return;
      }

      // Soft sunlit diagonal silk ray sweeps gently across the painting
      gsap.fromTo(
        rayRef.current,
        { xPercent: -65, opacity: 0 },
        {
          xPercent: 65,
          opacity: 0.42,
          duration: 5.0,
          ease: 'sine.inOut',
        }
      );

      // Subtle living rotation on the circular gold star emblem
      gsap.to(ringRef.current, {
        rotation: 90,
        duration: 8.5,
        ease: 'none',
      });

      tl.fromTo(
        emblemRef.current,
        { opacity: 0, scale: 0.55, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.85, ease: 'back.out(1.6)' }
      )
        .fromTo(
          loveRef.current,
          { opacity: 0, y: 18, letterSpacing: '0.5em' },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.32em',
            duration: 1.05,
            ease: 'power3.out',
          },
          '-=0.55'
        )
        .fromTo(
          andBadgeRef.current,
          { opacity: 0, scale: 0.4 },
          { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' },
          '-=0.7'
        )
        .fromTo(
          [ribbonLeftRef.current, ribbonRightRef.current],
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          thanksRef.current,
          { opacity: 0, y: 22, x: 14, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: 1.15,
            ease: 'power3.out',
          },
          '-=0.6'
        )
        .fromTo(
          footerLineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.8, duration: 0.75, ease: 'power2.out' },
          '-=0.65'
        )
        // Graceful hold so visitors admire both "Love and Thanks" and the swans
        .to(stageRef.current, {
          y: -5,
          duration: 2.6,
          ease: 'sine.inOut',
        })
        // Dissolve text smoothly while swan backdrop carries straight into couple portrait!
        .to(stageRef.current, {
          opacity: 0,
          y: -14,
          duration: 0.95,
          ease: 'power2.inOut',
        });
    }, rootRef);

    return () => ctx.revert();
  }, [active, isRevealing, onComplete, reducedMotion]);

  if (!active) return null;

  return (
    <div ref={rootRef} className="love-thanks-scope" aria-live="polite" aria-label="Love and Thanks">
      {/* Bespoke fine-art watercolor swans backdrop (z-index: 2, behind petals) */}
      <div ref={silkRef} className="cinema-silk" aria-hidden="true">
        <picture className="floral-intro__picture">
          <source media="(orientation: portrait)" srcSet={SWANS_BG_MOBILE} />
          <img
            ref={swansImgRef}
            src={SWANS_BG_DESKTOP}
            alt=""
            className="cinema-silk__art"
            decoding="sync"
            draggable={false}
          />
        </picture>
        <div ref={rayRef} className="cinema-silk__ray" />
        <div className="cinema-silk__soft-top" />
      </div>

      {/* Subtle twinkling rose-gold light motes */}
      <GoldMotes active={active} count={20} seed={5821} reducedMotion={reducedMotion} />

      {/* Open cinematic title poised gracefully above the pair of white swans */}
      <section className="cinema-title-layer">
        <div
          ref={stageRef}
          className="cinema-title"
          style={{ opacity: isRevealing ? 1 : 0 }}
        >
          <div ref={emblemRef} className="cinema-emblem" aria-hidden="true">
            <svg
              ref={ringRef}
              className="cinema-emblem__ring"
              viewBox="0 0 88 88"
              fill="none"
            >
              <circle cx="44" cy="44" r="39" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 4" opacity="0.72" />
              <circle cx="44" cy="44" r="33" stroke="currentColor" strokeWidth="0.9" opacity="0.58" />
              <circle cx="44" cy="5" r="2" fill="currentColor" />
              <circle cx="44" cy="83" r="2" fill="currentColor" />
            </svg>
            {/* Intertwined large heart & small heart icon */}
            <svg className="cinema-emblem__hearts" viewBox="0 0 48 44" fill="none" aria-hidden="true">
              {/* Larger romantic rose-gold heart */}
              <path
                d="M21 37.5 C21 37.5, 5.5 27.6, 5.5 16.2 C5.5 10.6, 9.8 6.8, 14.8 6.8 C17.9 6.8, 20.1 8.4, 21 10.7 C21.9 8.4, 24.1 6.8, 27.2 6.8 C32.2 6.8, 36.5 10.6, 36.5 16.2 C36.5 27.6, 21 37.5, 21 37.5 Z"
                fill="rgba(182, 134, 102, 0.22)"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Smaller nestled/intertwined heart overlapping gracefully */}
              <path
                d="M32.5 34.2 C32.5 34.2, 23.8 28.6, 23.8 22.4 C23.8 19.3, 26.2 17.2, 29.0 17.2 C30.8 17.2, 32.0 18.1, 32.5 19.4 C33.0 18.1, 34.2 17.2, 36.0 17.2 C38.8 17.2, 41.2 19.3, 41.2 22.4 C41.2 28.6, 32.5 34.2, 32.5 34.2 Z"
                fill="rgba(255, 250, 245, 0.92)"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              {/* Tiny inner rose-gold shimmer fill inside the small heart */}
              <path
                d="M32.5 31.6 C32.5 31.6, 26.2 27.4, 26.2 22.8 C26.2 20.7, 27.8 19.4, 29.6 19.4 C30.8 19.4, 31.9 20.1, 32.5 21.1 C33.1 20.1, 34.2 19.4, 35.4 19.4 C37.2 19.4, 38.8 20.7, 38.8 22.8 C38.8 27.4, 32.5 31.6, 32.5 31.6 Z"
                fill="rgba(182, 134, 102, 0.34)"
              />
            </svg>
          </div>

          <h1 className="cinema-title__heading">
            <span ref={loveRef} className="cinema-title__love foil-rose-text">
              Love
            </span>

            <span className="cinema-title__ribbon">
              <span
                ref={ribbonLeftRef}
                className="cinema-title__ribbon-line cinema-title__ribbon-line--left"
                aria-hidden="true"
              />
              <span ref={andBadgeRef} className="cinema-title__and-badge">
                and
              </span>
              <span
                ref={ribbonRightRef}
                className="cinema-title__ribbon-line cinema-title__ribbon-line--right"
                aria-hidden="true"
              />
            </span>

            <span ref={thanksRef} className="cinema-title__thanks foil-rose-text">
              Thanks
            </span>
          </h1>

          <div ref={footerLineRef} className="cinema-title__footer" aria-hidden="true">
            <span className="cinema-title__footer-line" />
            <span className="cinema-title__footer-diamond" />
            <span className="cinema-title__footer-line" />
          </div>
        </div>
      </section>
    </div>
  );
}
