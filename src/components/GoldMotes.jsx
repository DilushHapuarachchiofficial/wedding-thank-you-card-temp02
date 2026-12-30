import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';

function makeRng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Ultra-delicate drifting champagne-gold dust motes for living luxury warmth.
 */
export function GoldMotes({ active, count = 18, seed = 7731, reducedMotion }) {
  const rootRef = useRef(null);
  const moteRefs = useRef([]);

  const motes = useMemo(() => {
    const rand = makeRng(seed);
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const total = isMobile ? Math.max(10, Math.round(count * 0.72)) : count;

    return Array.from({ length: total }, (_, i) => ({
      id: i,
      left: 6 + rand() * 88,
      top: 6 + rand() * 88,
      size: 2.2 + rand() * 3.8,
      driftY: -22 - rand() * 34,
      driftX: (rand() - 0.5) * 26,
      duration: 4.5 + rand() * 4.5,
      twinkleDur: 2.2 + rand() * 2.8,
      delay: rand() * 2.6,
      peakOpacity: 0.35 + rand() * 0.48,
    }));
  }, [count, seed]);

  useEffect(() => {
    if (!active || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      motes.forEach((m, idx) => {
        const el = moteRefs.current[idx];
        if (!el) return;

        gsap.fromTo(
          el,
          { x: 0, y: 0, scale: 0.65 },
          {
            x: m.driftX,
            y: m.driftY,
            scale: 1.15,
            duration: m.duration,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: m.delay,
          }
        );

        gsap.fromTo(
          el,
          { opacity: 0.08 },
          {
            opacity: m.peakOpacity,
            duration: m.twinkleDur,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: m.delay * 0.6,
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [active, motes, reducedMotion]);

  if (!active || reducedMotion) return null;

  return (
    <div ref={rootRef} className="gold-motes" aria-hidden="true">
      {motes.map((m, idx) => (
        <span
          key={m.id}
          ref={(el) => {
            moteRefs.current[idx] = el;
          }}
          className="gold-motes__dot"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: `${m.size}px`,
            height: `${m.size}px`,
          }}
        />
      ))}
    </div>
  );
}
