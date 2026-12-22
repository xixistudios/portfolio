import {useEffect, useRef, useState} from 'react';

// Start the first request shortly before a section can be seen. Keep it cached on return.
export function useNearScreen<T extends HTMLElement>(margin = 700) {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!ref.current || near) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNear(true);
    }, { rootMargin: margin+'px 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [margin, near]);
  return [ref, near] as const;
}
