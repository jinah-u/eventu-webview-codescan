import { useEffect, useRef } from 'react';

interface UseImpressionOption {
  onImpression: () => void;
  viewabilityRatio?: number; // 노출 기준 비율 0 ~ 1
  viewabilityDuration?: number; // 노출 기준 시간 (secs)
}

export const useImpression = <T extends HTMLElement>({
  onImpression,
  viewabilityRatio = 0.5,
  viewabilityDuration = 1000,
}: UseImpressionOption): React.RefObject<T> => {
  const elementRef = useRef<T | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= viewabilityRatio) {
          timerRef.current = setTimeout(() => {
            onImpression();
          }, viewabilityDuration);
        } else {
          // 50% 미만이면 타이머 취소
          if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
          }
        }
      },
      { threshold: [viewabilityRatio] },
    );

    const target = elementRef.current;
    if (target) observer.observe(target);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (target) observer.unobserve(target);
      observer.disconnect();
    };
  }, [onImpression, viewabilityRatio, viewabilityDuration]);

  return elementRef;
};
