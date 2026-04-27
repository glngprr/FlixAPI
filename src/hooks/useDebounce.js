import { useState, useEffect } from "react";

// Hook ini akan menunda update value selama (delay) milidetik
export default function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set timer untuk mengupdate value
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Kalau user mengetik lagi sebelum delay habis, batalkan timer sebelumnya
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
