import { useState, useEffect } from 'react';

export function useCountdown(endTime: number) {
  const [timeLeft, setTimeLeft] = useState(() => calc(endTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calc(endTime));
    }, 1000);
    return () => clearInterval(timer);
  }, [endTime]);

  function calc(endTime: number) {
    const now = Date.now();
    let diff = Math.max(0, endTime - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * 1000 * 60 * 60 * 24;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * 1000 * 60 * 60;
    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * 1000 * 60;
    const seconds = Math.floor(diff / 1000);
    return { days, hours, minutes, seconds };
  }

  return timeLeft;
}
