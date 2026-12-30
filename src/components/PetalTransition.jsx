import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { PETAL_IMAGES } from '../constants/assets';

function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Cohesive luxury transition synced with the floral intro parting open:
 * - Dual expanding antique rose-gold water/light ripples from the exact tap point
 * - Delicate golden stardust sparkles spiraling gently outward
 * - Two organic waves of real white rose & peony petals swept diagonally
 *   on a romantic breeze directly into the swan watercolor pond beneath
 * Zero jarring white flash wall!
 */
export function PetalTransition({
  active,
  origin = { x: 50, y: 50 },
  reducedMotion,
  onComplete,
}) {
  const containerRef = useRef(null);
  const rippleOuterRef = useRef(null);
  const rippleInnerRef = useRef(null);
  const haloRef = useRef(null);
  const petalRefs = useRef([]);
  const sparkRefs = useRef([]);
  const completedRef = useRef(false);

  const petals = useMemo(() => {
    const isNarrow = typeof window !== 'undefined' && window.innerWidth < 768;
    const count = isNarrow ? 24 : 34;
    const rand = seededRandom(202608);

    return Array.from({ length: count }, (_, i) => {
      // Sweeping romantic radial + diagonal wind breeze (never flat straight lines)
      const baseAngle = (i / count) * Math.PI * 2;
      const angle = baseAngle + (rand() - 0.5) * 0.36;
      const wave = i % 3 === 0 ? 1 : 0; // Secondary graceful trailing wave

      const dist = (wave ? 0.56 : 0.42) + rand() * 0.62;
      const breezeX = 0.18 + rand() * 0.16;
      const breezeY = -0.1 + (rand() - 0.4) * 0.16;

      const dxPct = Math.cos(angle) * dist * 95 + breezeX * 70;
      const dyPct = Math.sin(angle) * dist * 95 + breezeY * 65;

      const tier = rand();
      const isForeground = tier > 0.78;
      const isDistant = tier < 0.28;
      const size = isForeground
        ? (isNarrow ? 62 : 84) + rand() * 30
        : isDistant
          ? (isNarrow ? 24 : 30) + rand() * 12
          : (isNarrow ? 36 : 48) + rand() * 22;

      return {
        id: i,
        src: PETAL_IMAGES[Math.floor(rand() * PETAL_IMAGES.length)],
        size,
        startOffsetX: (rand() - 0.5) * 38,
        startOffsetY: (rand() - 0.5) * 38,
        dxPct,
        dyPct,
        startRot: rand() * 360,
        spinZ: (rand() > 0.5 ? 1 : -1) * (85 + rand() * 145),
        spinX: (rand() > 0.5 ? 1 : -1) * (20 + rand() * 20),
        spinY: (rand() > 0.5 ? 1 : -1) * (22 + rand() * 20),
        delay: (wave ? 0.22 : 0.04) + rand() * 0.22,
        duration: 1.55 + rand() * 0.75,
        blur: isNarrow ? 0 : isForeground ? 1.4 + rand() * 0.8 : isDistant ? 0.5 : 0,
        maxOpacity: isForeground ? 0.74 : isDistant ? 0.7 : 0.94,
        scaleStart: 0.42 + rand() * 0.3,
        scaleEnd: isForeground ? 1.38 + rand() * 0.38 : 0.95 + rand() * 0.38,
      };
    });
  }, []);

  const sparks = useMemo(() => {
    const isNarrow = typeof window !== 'undefined' && window.innerWidth < 768;
    const count = isNarrow ? 16 : 24;
    const rand = seededRandom(55129);

    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.35;
      const radius = 0.22 + rand() * 0.52;
      return {
        id: i,
        size: 3 + rand() * 5,
        angle,
        radius,
        delay: 0.05 + rand() * 0.32,
        duration: 1.15 + rand() * 0.7,
      };
    });
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    completedRef.current = false;

    const ctx = gsap.context(() => {
      const triggerNext = () => {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete?.();
        }
      };

      if (reducedMotion) {
        gsap.delayedCall(0.55, triggerNext);
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const maxDim = Math.max(vw, vh);

      // Soft warm golden light pulse right at tap point (translucent, never blocks swans!)
      gsap.fromTo(
        haloRef.current,
        { scale: 0.25, opacity: 0.72 },
        {
          scale: 2.2,
          opacity: 0,
          duration: 1.25,
          ease: 'power2.out',
        }
      );

      // Expanding delicate dual antique rose-gold ripples (like water on the swan pond!)
      gsap.fromTo(
        rippleInnerRef.current,
        { scale: 0.15, opacity: 0.85 },
        {
          scale: (maxDim * 1.15) / 140,
          opacity: 0,
          duration: 1.35,
          ease: 'power2.out',
        }
      );

      gsap.fromTo(
        rippleOuterRef.current,
        { scale: 0.1, opacity: 0.58 },
        {
          scale: (maxDim * 1.45) / 140,
          opacity: 0,
          duration: 1.65,
          delay: 0.14,
          ease: 'power2.out',
        }
      );

      // Delicate rose-gold stardust sparkles radiating gently from tap
      sparkRefs.current.forEach((el, idx) => {
        if (!el) return;
        const s = sparks[idx];
        const dist = s.radius * (maxDim * 0.42);
        gsap.fromTo(
          el,
          { x: 0, y: 0, scale: 0.3, opacity: 0 },
          {
            x: Math.cos(s.angle) * dist,
            y: Math.sin(s.angle) * dist - 18,
            scale: 1.25,
            duration: s.duration,
            delay: s.delay,
            ease: 'power2.out',
          }
        );
        gsap
          .timeline({ delay: s.delay })
          .to(el, { opacity: 0.92, duration: s.duration * 0.25, ease: 'power1.out' })
          .to(el, { opacity: 0, duration: s.duration * 0.75, ease: 'power2.in' });
      });

      // Two organic waves of real ivory petals swept diagonally away
      petalRefs.current.forEach((el, idx) => {
        if (!el) return;
        const p = petals[idx];
        const targetX = (p.dxPct / 100) * (maxDim * 0.72);
        const targetY = (p.dyPct / 100) * (maxDim * 0.66);

        gsap.fromTo(
          el,
          {
            x: p.startOffsetX,
            y: p.startOffsetY,
            scale: p.scaleStart,
            rotationZ: p.startRot,
            rotationX: 0,
            rotationY: 0,
          },
          {
            x: targetX,
            y: targetY,
            scale: p.scaleEnd,
            rotationZ: p.startRot + p.spinZ,
            rotationX: p.spinX,
            rotationY: p.spinY,
            duration: p.duration,
            delay: p.delay,
            ease: 'power2.out',
          }
        );

        gsap
          .timeline({ delay: p.delay })
          .fromTo(
            el,
            { opacity: 0 },
            { opacity: p.maxOpacity, duration: p.duration * 0.18, ease: 'power1.out' }
          )
          .to(el, {
            opacity: p.maxOpacity * 0.88,
            duration: p.duration * 0.36,
            ease: 'none',
          })
          .to(el, {
            opacity: 0,
            duration: p.duration * 0.46,
            ease: 'power2.in',
          });
      });

      // Begin "LOVE and Thanks" calligraphy right as the floral curtain parts halfway
      gsap.delayedCall(0.75, triggerNext);
    }, containerRef);

    return () => ctx.revert();
  }, [active, onComplete, petals, reducedMotion, sparks]);

  if (!active) return null;

  const originStyle = {
    left: `${origin.x}%`,
    top: `${origin.y}%`,
  };

  return (
    <div ref={containerRef} className="petal-transition" aria-hidden="true">
      {!reducedMotion && (
        <>
          <div ref={haloRef} className="petal-transition__halo" style={originStyle} />
          <div ref={rippleInnerRef} className="petal-transition__ripple" style={originStyle} />
          <div
            ref={rippleOuterRef}
            className="petal-transition__ripple petal-transition__ripple--outer"
            style={originStyle}
          />

          <div className="petal-transition__sparks">
            {sparks.map((s, idx) => (
              <span
                key={s.id}
                ref={(el) => {
                  sparkRefs.current[idx] = el;
                }}
                className="petal-transition__spark"
                style={{
                  ...originStyle,
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                }}
              />
            ))}
          </div>

          <div className="petal-transition__field">
            {petals.map((petal, idx) => (
              <img
                key={petal.id}
                ref={(el) => {
                  petalRefs.current[idx] = el;
                }}
                src={petal.src}
                alt=""
                className="petal-transition__petal"
                style={{
                  ...originStyle,
                  width: `${petal.size}px`,
                  filter: petal.blur > 0 ? `blur(${petal.blur}px)` : undefined,
                }}
                draggable={false}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
