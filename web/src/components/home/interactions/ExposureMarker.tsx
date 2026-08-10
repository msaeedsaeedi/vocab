import { useEffect, useRef } from "react";

const storageKey = "vocab:homepage-exposure";

export default function ExposureMarker() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;

    const recordExposure = () => {
      try {
        if (!sessionStorage.getItem(storageKey)) {
          sessionStorage.setItem(storageKey, String(Date.now()));
        }
      } catch {
        // The interaction remains usable when browser storage is unavailable.
      }
    };

    if (!("IntersectionObserver" in window)) {
      recordExposure();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          recordExposure();
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={markerRef}
      aria-hidden="true"
      style={{ display: "block", inlineSize: 1, blockSize: 1 }}
    />
  );
}
