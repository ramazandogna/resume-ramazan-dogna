// What every page in this theme shares: light or dark, and text that appears on scroll.
import { useEffect, useState } from 'react';

// Light or dark: the saved choice, else the system's.
export type Theme = 'light' | 'dark';
export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('hk-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#15191c' : '#f2f4f6');
  }, [theme]);
  return [theme, () => setTheme(th => { const n = th === 'dark' ? 'light' : 'dark'; localStorage.setItem('hk-theme', n); return n; })];
}

export function useReveal(dep: unknown) {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}
