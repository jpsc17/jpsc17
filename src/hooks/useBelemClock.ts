import { useEffect, useState } from 'react';

function formatBelemTime(): string {
  try {
    const formatted = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Belem',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    return `${formatted} UTC-3`;
  } catch {
    return 'UTC-3';
  }
}

export function useBelemClock(): string {
  const [clock, setClock] = useState('UTC-3');

  useEffect(() => {
    setClock(formatBelemTime());
    const id = window.setInterval(() => {
      setClock(formatBelemTime());
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}
