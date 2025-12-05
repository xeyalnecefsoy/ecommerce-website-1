"use client";
import { useEffect, useState } from 'react';
import { IoMoonOutline, IoSunnyOutline } from 'react-icons/io5';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const stored = localStorage.getItem('theme');
    const isDark = stored ? stored === 'dark' : prefers;
    root.classList.toggle('dark', isDark);
    setDark(isDark);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    const root = document.documentElement;
    root.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <button
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className="btn-outline h-10 w-10 flex items-center justify-center leading-none shrink-0"
      title={dark ? 'Light mode' : 'Dark mode'}
    >
      {mounted ? (dark ? <IoSunnyOutline size={24} className="shrink-0" /> : <IoMoonOutline size={24} className="shrink-0" />) : null}
    </button>
  );
}
