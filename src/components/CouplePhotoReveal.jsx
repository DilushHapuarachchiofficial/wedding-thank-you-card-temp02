import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Heart } from 'lucide-react';
import {
  COUPLE_PHOTO_SRC,
  SWANS_BG_DESKTOP,
  SWANS_BG_MOBILE,
} from '../constants/assets';
import { DownloadPhotoButton } from './DownloadPhotoButton';
import { GoldMotes } from './GoldMotes';

/**
 * Reveals the couple's exact uploaded photograph inside an elegant soft pearl
 * museum-mat frame floating serenely above the romantic watercolor swans backdrop.
 * When used as a template before a photo is inserted, shows refined English
 * keepsake placeholder copy (zero developer file paths exposed).
 */
export function CouplePhotoReveal({
  active,
  src = COUPLE_PHOTO_SRC,
  reducedMotion,
}) {
  const rootRef = useRef(null);
  const artRef = useRef(null);
  const frameRef = useRef(null);
  const buttonWrapRef = useRef(null);
  const [imageMissing, setImageMissing] = useState(false);

  useEffect(() => {
    setImageMissing(false);
  }, [src]);

  useEffect(() => {
    if (!active) return undefined;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(artRef.current, { opacity: 1 });
        gsap.fromTo(
          frameRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.9, ease: 'power2.out' }
        );
        gsap.fromTo(
          buttonWrapRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6, delay: 0.45, ease: 'power2.out' }
        );
        return;
      }

      gsap.fromTo(
        artRef.current,
        { opacity: 0.92, scale: 1.015 },
        { opacity: 1, scale: 1, duration: 1.8, ease: 'power2.out' }
      );

      gsap.fromTo(
        frameRef.current,
        {
          opacity: 0,
          scale: 0.94,
          y: 14,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.45,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        buttonWrapRef.current,
        {
          opacity: 0,
          y: 10,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          delay: 0.75,
          ease: 'power2.out',
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [active, reducedMotion]);

  if (!active) return null;

  return (
    <div ref={rootRef} className="couple-reveal-scope" aria-label="Wedding photograph">
      {/* Continuous romantic watercolor white swans & blush roses artwork */}
      <div ref={artRef} className="couple-reveal__swans" aria-hidden="true">
        <picture className="floral-intro__picture">
          <source media="(orientation: portrait)" srcSet={SWANS_BG_MOBILE} />
          <img
            src={SWANS_BG_DESKTOP}
            alt=""
            className="cinema-silk__art"
            decoding="sync"
            draggable={false}
          />
        </picture>
        <div className="couple-reveal__swans-veil" />
      </div>

      <GoldMotes active={active} count={14} seed={9041} reducedMotion={reducedMotion} />

      <section className="couple-reveal">
        <div className="couple-reveal__layout">
          <div ref={frameRef} className="couple-reveal__frame">
            {imageMissing ? (
              <div className="couple-reveal__placeholder" role="status">
                <div className="couple-reveal__placeholder-inner">
                  <span className="couple-reveal__placeholder-icon" aria-hidden="true">
                    <Heart size={18} strokeWidth={1.3} />
                  </span>
                  <span className="couple-reveal__placeholder-line" aria-hidden="true" />
                  <p className="couple-reveal__placeholder-eyebrow">
                    Keepsake Frame
                  </p>
                  <p className="couple-reveal__placeholder-text">
                    Your Wedding Portrait
                  </p>
                  <p className="couple-reveal__placeholder-sub">
                    Your treasured photograph will appear gracefully here
                  </p>
                  <span className="couple-reveal__placeholder-line" aria-hidden="true" />
                </div>
              </div>
            ) : (
              <img
                src={src}
                alt="Couple wedding portrait"
                className="couple-reveal__photo"
                onError={() => setImageMissing(true)}
                draggable={false}
              />
            )}
          </div>

          <div ref={buttonWrapRef} className="couple-reveal__action">
            <DownloadPhotoButton
              src={src}
              filename="couple-photo.jpg"
              disabled={imageMissing}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
