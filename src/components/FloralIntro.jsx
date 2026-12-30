import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import {
  FLORAL_BG_DESKTOP,
  FLORAL_BG_MOBILE,
  PETAL_IMAGES,
} from '../constants/assets';
import { ArchCrestFrame, BotanicalSprig } from './FloralCrest';
import { GoldMotes } from './GoldMotes';

function initCrestDraw(container) {
  const paths = container.querySelectorAll('.crest-draw');
  paths.forEach((p) => {
    if (p.hasAttribute('pathLength')) {
      gsap.set(p, { strokeDasharray: 100, strokeDashoffset: 100 });
      return;
    }
    if (typeof p.getTotalLength !== 'function') return;
    const len = p.getTotalLength();
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
  });
  return paths;
}

/**
 * Full-screen luxury white floral introduction screen with animated
 * champagne-gold botanical crest, calligraphic centerpiece, floating
 * warm-ivory petals, shimmering light motes, and refined tap invitation.
 */
export function FloralIntro({
  isExiting,
  locked,
  onTap,
  reducedMotion,
}) {
  const rootRef = useRef(null);
  const bgRef = useRef(null);
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const veilRef = useRef(null);
  const ctaRef = useRef(null);
  const ambientPetalsRef = useRef([]);

  // Subtle decorative warm cream-white petals gently floating around the floral arch
  const ambientPetals = useMemo(
    () => [
      { id: 0, src: PETAL_IMAGES[0], left: '12%', top: '20%', size: 32, rot: -16, dur: 11, dx: 24, dy: 34 },
      { id: 1, src: PETAL_IMAGES[2], left: '80%', top: '16%', size: 28, rot: 22, dur: 13, dx: -22, dy: 38 },
      { id: 2, src: PETAL_IMAGES[4], left: '16%', top: '76%', size: 24, rot: 14, dur: 12, dx: 18, dy: -22 },
      { id: 3, src: PETAL_IMAGES[1], left: '78%', top: '74%', size: 34, rot: -26, dur: 14, dx: -24, dy: -20 },
      { id: 4, src: PETAL_IMAGES[5], left: '84%', top: '46%', size: 24, rot: 36, dur: 14.5, dx: -16, dy: 28 },
      { id: 5, src: PETAL_IMAGES[3], left: '8%', top: '48%', size: 26, rot: 12, dur: 12.5, dx: 20, dy: 24 },
    ],
    []
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const crestPaths = initCrestDraw(rootRef.current);
      const crestDots = rootRef.current.querySelectorAll('.crest-dot');
      const reveals = rootRef.current.querySelectorAll('.intro-reveal');

      // Background fades in gracefully
      gsap.fromTo(
        bgRef.current,
        { scale: reducedMotion ? 1 : 1.06, opacity: 0 },
        { scale: 1, opacity: 1, duration: reducedMotion ? 0.6 : 1.5, ease: 'power2.out' }
      );

      if (reducedMotion) {
        gsap.set(crestPaths, { strokeDashoffset: 0 });
        gsap.set(crestDots, { opacity: 1, scale: 1 });
        gsap.fromTo(
          cardRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.7, ease: 'power2.out' }
        );
        return;
      }

      // Choreographed luxury stationery entrance (snappy so it feels alive immediately)
      const introTl = gsap.timeline({ delay: 0.08 });

      introTl
        .fromTo(
          cardRef.current,
          { opacity: 0, scale: 0.97 },
          { opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out' }
        )
        .to(
          crestPaths,
          {
            strokeDashoffset: 0,
            duration: 1.0,
            stagger: 0.025,
            ease: 'power2.inOut',
          },
          '-=0.4'
        )
        .fromTo(
          crestDots,
          { opacity: 0, scale: 0, transformOrigin: 'center' },
          { opacity: 1, scale: 1, duration: 0.4, stagger: 0.04, ease: 'back.out(2)' },
          '-=0.55'
        )
        .fromTo(
          reveals,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
          },
          '-=0.85'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
          '-=0.35'
        );

      // Gentle living floral camera drift
      gsap.to(bgRef.current, {
        scale: 1.04,
        xPercent: 0.3,
        yPercent: -0.3,
        duration: 10.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.4,
      });

      // Soft warm dappled sunlight breathing
      gsap.to(glowRef.current, {
        opacity: 0.78,
        scale: 1.08,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Warm ivory petals floating gracefully (gentle tilt so they never go edge-on)
      ambientPetalsRef.current.forEach((el, i) => {
        if (!el) return;
        const p = ambientPetals[i];
        gsap.fromTo(
          el,
          { rotationZ: p.rot, rotationX: -12, rotationY: 12, x: 0, y: 0, opacity: 0.7 },
          {
            x: p.dx,
            y: p.dy,
            rotationZ: p.rot + (i % 2 === 0 ? 28 : -24),
            rotationX: 16,
            rotationY: -18,
            opacity: 0.95,
            duration: p.dur,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: i * 0.35,
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [ambientPetals, reducedMotion]);

  // Tap exit: cinematic floral zoom + dreamy white fade
  useEffect(() => {
    if (!isExiting) return;
    const ctx = gsap.context(() => {
      gsap.killTweensOf([bgRef.current, cardRef.current, glowRef.current]);

      gsap.to(cardRef.current, {
        opacity: 0,
        scale: reducedMotion ? 1 : 0.94,
        y: reducedMotion ? 0 : -18,
        duration: reducedMotion ? 0.35 : 0.65,
        ease: 'power2.inOut',
      });

      if (reducedMotion) {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.75,
          ease: 'power2.inOut',
        });
        return;
      }

      // Soft cinematic lens-zoom & dissolve straight into the shimmering swans beneath!
      // NO harsh white flash wall covering the transition.
      gsap.to(bgRef.current, {
        scale: 1.28,
        filter: 'blur(9px) brightness(1.06)',
        opacity: 0,
        duration: 1.55,
        ease: 'power2.inOut',
      });

      gsap.to(glowRef.current, {
        opacity: 0.25,
        scale: 1.35,
        duration: 1.3,
        ease: 'power2.out',
      });

      gsap.to(ambientPetalsRef.current, {
        opacity: 0,
        scale: 1.45,
        duration: 0.75,
        stagger: 0.03,
        ease: 'power2.in',
      });

      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.85,
        delay: 0.75,
        ease: 'power2.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, [isExiting, reducedMotion]);

  const handleTapEvent = (event) => {
    if (locked || isExiting) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    onTap({ x: Number.isFinite(x) ? x : 50, y: Number.isFinite(y) ? y : 50 });
  };

  const handleKeyDown = (event) => {
    if (locked || isExiting) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onTap({ x: 50, y: 50 });
    }
  };

  return (
    <section
      ref={rootRef}
      className="floral-intro"
      role="button"
      tabIndex={locked || isExiting ? -1 : 0}
      aria-label="Tap to experience"
      aria-disabled={locked || isExiting}
      style={{ pointerEvents: isExiting ? 'none' : 'auto' }}
      onClick={handleTapEvent}
      onKeyDown={handleKeyDown}
    >
      <div ref={bgRef} className="floral-intro__bg-wrap" aria-hidden="true">
        <picture className="floral-intro__picture">
          <source media="(orientation: portrait)" srcSet={FLORAL_BG_MOBILE} />
          <img
            src={FLORAL_BG_DESKTOP}
            alt=""
            className="floral-intro__image"
            decoding="sync"
            fetchPriority="high"
            draggable={false}
          />
        </picture>
      </div>

      {/* Warm natural sunlight atmosphere */}
      <div ref={glowRef} className="floral-intro__sunlight" aria-hidden="true" />

      {/* Subtle twinkling champagne-gold light motes */}
      <GoldMotes active={!isExiting} count={18} seed={3109} reducedMotion={reducedMotion} />

      {/* Subtle floating warm-ivory rose petals */}
      {!reducedMotion && (
        <div className="floral-intro__petals" aria-hidden="true">
          {ambientPetals.map((petal, idx) => (
            <img
              key={petal.id}
              ref={(el) => {
                ambientPetalsRef.current[idx] = el;
              }}
              src={petal.src}
              alt=""
              className="floral-intro__petal"
              style={{
                left: petal.left,
                top: petal.top,
                width: `${petal.size}px`,
              }}
              draggable={false}
            />
          ))}
        </div>
      )}

      {/* White atmospheric transition veil */}
      <div ref={veilRef} className="floral-intro__veil" aria-hidden="true" />

      {/* Luxury arched centerpiece framed inside the floral borders */}
      <div ref={cardRef} className="floral-intro__centerpiece">
        <div className="floral-intro__glow-backing" aria-hidden="true" />
        <ArchCrestFrame className="floral-intro__arch" />

        <div className="floral-intro__content">
          <BotanicalSprig className="floral-intro__sprig floral-intro__sprig--top" />

          <p className="floral-intro__eyebrow intro-reveal">
            With All Our Hearts
          </p>

          <h1 className="floral-intro__script intro-reveal foil-text">
            Thank You
          </h1>

          <p className="floral-intro__subtitle intro-reveal">
            for sharing in the joy of our day
          </p>

          <div className="floral-intro__divider intro-reveal" aria-hidden="true">
            <span className="floral-intro__divider-line" />
            <span className="floral-intro__divider-diamond" />
            <span className="floral-intro__divider-line" />
          </div>

          <div ref={ctaRef} className="floral-intro__cta">
            <span className="floral-intro__pulse" aria-hidden="true" />
            <span className="floral-intro__label">TAP TO EXPERIENCE</span>
            <span className="floral-intro__cta-shimmer" aria-hidden="true" />
          </div>

          <BotanicalSprig
            className="floral-intro__sprig floral-intro__sprig--bottom"
            flipped
          />
        </div>
      </div>
    </section>
  );
}
