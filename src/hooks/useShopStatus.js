import { useEffect, useState } from 'react';
import { SHOP_CONFIG } from '../data/shopData';

function computeColomboStatus() {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Colombo',
      weekday: 'short',
      hour: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const hour = hourRaw === 24 ? 0 : hourRaw;

    if (weekday === SHOP_CONFIG.closedDay) {
      return {
        isOpen: false,
        isFriday: true,
        text: 'CLOSED FRIDAY • OPENS SAT 6PM',
      };
    }

    if (hour >= SHOP_CONFIG.openHour24 && hour < SHOP_CONFIG.closeHour24) {
      return {
        isOpen: true,
        isFriday: false,
        text: 'OPEN NOW • 6PM–10PM',
      };
    }

    return {
      isOpen: false,
      isFriday: false,
      text: 'OPEN 6PM–10PM • FRI CLOSED',
    };
  } catch {
    return {
      isOpen: false,
      isFriday: false,
      text: 'OPEN 6PM–10PM • FRI CLOSED',
    };
  }
}

export function useShopStatus() {
  const [status, setStatus] = useState(computeColomboStatus);

  useEffect(() => {
    const id = setInterval(() => {
      setStatus(computeColomboStatus());
    }, 60000);
    return () => clearInterval(id);
  }, []);

  return status;
}