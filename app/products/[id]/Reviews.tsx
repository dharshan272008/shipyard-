"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ReviewsContent = dynamic(() => import("./ReviewsContent"), {
  loading: () => <p role="status">Loading reviews…</p>,
});

export default function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="reviews-title">
      <h2 id="reviews-title">Customer reviews</h2>
      {shouldLoad ? (
        <ReviewsContent />
      ) : (
        <p>Reviews load as you scroll.</p>
      )}
    </section>
  );
}
