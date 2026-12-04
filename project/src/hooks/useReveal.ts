import { useEffect, useRef } from 'react';

export function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-8');
            entry.target.classList.add('opacity-100', 'translate-y-0');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    node.classList.add('opacity-0', 'translate-y-8');
    node.style.transition = 'opacity 0.7s ease-out, transform 0.7s ease-out';
    observer.observe(node);

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
