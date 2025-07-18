// src/hooks/useCountingAnimation.ts
import { useEffect, useState, useRef } from 'react';

const useCountingAnimation = (targetValue: string, duration: number = 2000): [number | string, React.RefObject<HTMLDivElement>] => {
  const [count, setCount] = useState<number | string>(0);
  const ref = useRef<HTMLDivElement>(null); // Ref for a div element
  const hasStarted = useRef<boolean>(false); // Flag to ensure animation runs only once

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          let start: DOMHighResTimeStamp | null = null;

          // Extract numeric part, handling potential commas (though your examples don't have them yet)
          const numericTarget = parseFloat(targetValue.replace(/[^0-9.]/g, ''));
          const isPlus = targetValue.includes('+');
          const isK = targetValue.toLowerCase().includes('k'); // Case-insensitive for 'k'
          const isM = targetValue.toLowerCase().includes('m'); // Case-insensitive for 'm'

          const animate = (timestamp: DOMHighResTimeStamp) => {
            if (!start) start = timestamp;
            const progress = (timestamp - start) / duration;

            let current = numericTarget * Math.min(progress, 1);

            let formattedValue: string;

            if (isK) {
              formattedValue = Math.floor(current).toLocaleString() + 'K'; // Count up to the number, then add K
            } else if (isM) {
              formattedValue = Math.floor(current).toLocaleString() + 'M'; // Count up to the number, then add M
            } else {
              // Default numeric counting
              formattedValue = Math.floor(current).toLocaleString();
            }

            // Append '+' if original target had it
            if (isPlus && progress >= 1) { // Only append '+' at the end
              formattedValue += '+';
            }

            setCount(formattedValue);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              // Ensure final value is exactly the target after animation completes
              setCount(targetValue);
            }
          };

          requestAnimationFrame(animate);
          // Disconnect observer after animation starts
          observer.disconnect();
        }
      },
      { threshold: 0.5 } // Trigger when 50% of the element is visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [targetValue, duration]);

  return [count, ref];
};

export default useCountingAnimation;