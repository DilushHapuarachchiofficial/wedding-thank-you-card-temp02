import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { PETAL_IMAGES } from '../constants/assets';

function makeRng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Continuous layered warm-ivory rose petal rain.
 * Uses gentle 3D tilt (never flipping 90° edge-on into thin splinters!) and
 * separate track/petal transforms so GSAP animations never conflict.
 */
export function FallingPetals({
  active,
  layer = 'back',
  density = 'normal',
  reducedMotion,
}) {
  const containerRef = useRef(null);
  const trackRefs = useRef([]);
  const petalRefs = useRef([]);

  const petals = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const isFront = layer === 'front';
    const seed = isFront ? 9183 : 4219;
    const rand = makeRng(seed);

    let count;
    if (density === 'light') {
      count = isFront ? (isMobile ? 4 : 6) : isMobile ? 8 : 12;
    } else {
      count = isFront ? (isMobile ? 6 : 8) : isMobile ? 12 : 16;
    }

    return Array.from({ length: count }, (_, i) => {
      let leftPct;
      if (isFront && density === 'normal') {
        leftPct = i % 2 === 0 ? 1 + rand() * 25 : 74 + rand() * 24;
      } else {
        leftPct = 3 + rand() * 92;
      }

      const size = isFront
        ? (isMobile ? 24 : 30) + rand() * (isMobile ? 14 : 20)
        : (isMobile ? 18 : 22) + rand() * (isMobile ? 14 : 18);

      return {
        id: `${layer}-${i}`,
        src: PETAL_IMAGES[Math.floor(rand() * PETAL_IMAGES.length)],
        leftPct,
        size,
        duration: isFront ? 10 + rand() * 5.5 : 13 + rand() * 7.5,
        swayAmp: (isFront ? 24 : 18) + rand() * 26,
        swayDur: 3.3 + rand() * 2.5,
        startRot: rand() * 360,
        spinDir: rand() > 0.5 ? 1 : -1,
        spinAmount: 75 + rand() * 115,
        tiltX: 18 + rand() * 16, // Gentle natural cup tilt (never 90° flat line!)
        tiltY: 20 + rand() * 18,
        initialProgress: rand(),
        opacity: isFront ? 0.68 + rand() * 0.24 : 0.62 + rand() * 0.26,
        blur: isMobile ? 0 : isFront ? (rand() > 0.62 ? 0.7 : 0) : 0.25 + rand() * 0.45,
        driftX: (rand() - 0.44) * 64,
      };
    });
  }, [density, layer]);

  useEffect(() => {
    if (!active || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const vh = window.innerHeight;
      const startY = -96;
      const endY = vh + 116;

      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.25, ease: 'power2.out' }
      );

      petals.forEach((p, idx) => {
        const track = trackRefs.current[idx];
        const img = petalRefs.current[idx];
        if (!track || !img) return;

        // Outer track: vertical gravity fall + steady horizontal breeze
        const fall = gsap.fromTo(
          track,
          { y: startY, x: 0 },
          {
            y: endY,
            x: p.driftX,
            duration: p.duration,
            repeat: -1,
            ease: 'none',
          }
        );
        fall.progress(p.initialProgress);

        // Inner petal: gentle sinusoidal sway
        const sway = gsap.fromTo(
          img,
          { x: -p.swayAmp * 0.5 },
          {
            x: p.swayAmp * 0.5,
            duration: p.swayDur,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
        sway.progress(p.initialProgress);

        // Natural soft petal flutter (strictly capped below 40° so petals stay full-shaped!)
        const spin = gsap.fromTo(
          img,
          {
            rotationZ: p.startRot,
            rotationX: -p.tiltX,
            rotationY: p.tiltY,
            scaleX: 0.92,
          },
          {
            rotationZ: p.startRot + p.spinDir * p.spinAmount,
            rotationX: p.tiltX,
            rotationY: -p.tiltY,
            scaleX: 1.0,
            duration: p.swayDur * 1.45,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
        spin.progress(p.initialProgress);
      });
    }, containerRef);

    return () => ctx.revert();
  }, [active, petals, reducedMotion]);

  if (!active || reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      className={`falling-petals falling-petals--${layer}`}
      aria-hidden="true"
    >
      {petals.map((p, idx) => (
        <div
          key={p.id}
          ref={(el) => {
            trackRefs.current[idx] = el;
          }}
          className="falling-petals__track"
          style={{ left: `${p.leftPct}%` }}
        >
          <img
            ref={(el) => {
              petalRefs.current[idx] = el;
            }}
            src={p.src}
            alt=""
            className="falling-petals__petal"
            style={{
              width: `${p.size}px`,
              opacity: p.opacity,
              filter: p.blur > 0 ? `blur(${p.blur}px)` : undefined,
            }}
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}
