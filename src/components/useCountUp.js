import { useState, useEffect } from "react";

function useCountUp(endValue, duration = 2000, trigger = true) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return; // solo anima cuando se activa

    let start = 0;
    const increment = endValue / (duration / 16); // ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= endValue) {
        clearInterval(timer);
        setCount(endValue);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [endValue, duration, trigger]);

  return count;
}

export default useCountUp;
