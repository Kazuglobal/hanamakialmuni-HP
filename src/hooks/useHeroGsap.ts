import { useLayoutEffect, RefObject } from 'react';
import gsap from 'gsap';

/**
 * Orchestrates a crisp, accessible GSAP first-view (hero) entrance timeline
 * using deterministic fromTo tweens so elements never get stuck at opacity: 0
 * under CSS transitions or React StrictMode re-mounts.
 */
export function useHeroGsap(scopeRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const q = (selector: string) => scope.querySelectorAll(selector);
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      const media = q('[data-gsap="hero-media"]');
      if (media.length > 0) {
        tl.fromTo(
          media,
          { opacity: 0, y: 16, scale: 1.045 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      const lines = q('[data-gsap="hero-line"]');
      if (lines.length > 0) {
        tl.fromTo(
          lines,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.13,
            clearProps: 'transform,opacity',
          },
          media.length > 0 ? 0.14 : 0.04
        );
      }

      const copy = q('[data-gsap="hero-copy"]');
      if (copy.length > 0) {
        tl.fromTo(
          copy,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          lines.length > 0 ? '-=0.38' : 0.12
        );
      }

      const ctas = q('[data-gsap="hero-cta"]');
      if (ctas.length > 0) {
        tl.fromTo(
          ctas,
          { y: 16, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.52,
            stagger: 0.09,
            ease: 'back.out(1.45)',
            clearProps: 'transform,opacity',
          },
          '-=0.3'
        );
      }

      const cards = q('[data-gsap="hero-card"]');
      if (cards.length > 0) {
        tl.fromTo(
          cards,
          { y: 22, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.52,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          '-=0.32'
        );
      }

      // Gentle ambient motion for organic background blobs
      const floats = q('[data-gsap="hero-float"]');
      if (floats.length > 0) {
        floats.forEach((el, idx) => {
          gsap.to(el, {
            y: idx % 2 === 0 ? -7 : 7,
            x: idx % 2 === 0 ? 4 : -4,
            rotation: idx % 2 === 0 ? 2 : -2,
            duration: 3.6 + idx * 0.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        });
      }

      // Delicate twinkle for botanical sparkle accents
      const sparkles = q('[data-gsap="hero-sparkle"]');
      if (sparkles.length > 0) {
        sparkles.forEach((el, idx) => {
          gsap.to(el, {
            scale: 1.14,
            rotation: idx % 2 === 0 ? 10 : -10,
            duration: 2.2 + idx * 0.35,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        });
      }
    }, scopeRef);

    return () => ctx.revert();
  }, [scopeRef]);
}
