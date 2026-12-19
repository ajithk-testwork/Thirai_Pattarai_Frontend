import { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

export function useGSAPReveal(
  scopeRef: RefObject<HTMLElement | null>,
  selector: string = '[data-gsap-reveal]',
  deps: unknown[] = []
): void {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const scope = scopeRef.current;
      if (!scope) return;

      const elements = scope.querySelectorAll<HTMLElement>(selector);
      if (!elements.length) return;

      elements.forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    },
    { scope: scopeRef, dependencies: deps }
  );
}
