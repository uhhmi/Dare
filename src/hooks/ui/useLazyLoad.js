import { useEffect, useRef, useState } from "react";

const useLazyLoad = () => {
  const ref = useRef(null);
  const [ isVisible, setIsVisible ] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // load only once
        }
      },
      {
        threshold: 0.25, // 25% visible
        rootMargin: "200px"
      }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

export default useLazyLoad;
