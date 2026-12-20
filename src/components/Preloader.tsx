import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress < 100) return;

    const fadeTimer = window.setTimeout(() => setIsFading(true), 150);
    const doneTimer = window.setTimeout(() => onComplete(), 680);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [progress, onComplete]);

  return (
    <div
      aria-hidden={isFading}
      className={`fixed inset-0 z-[100] flex flex-col justify-end bg-[#090C12] px-6 py-8 transition-opacity duration-500 sm:px-10 sm:py-10 ${
        isFading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex items-end justify-between gap-6">
        <div className="font-display text-7xl font-bold leading-none tracking-tight text-white tabular-nums sm:text-9xl">
          {String(progress).padStart(2, '0')}
        </div>
        <div className="text-right">
          <p className="font-display text-lg font-semibold tracking-wide text-white">
            Dra. Sara
          </p>
          <p className="mt-1 text-xs tracking-wide text-[#93A4C4]">
            Nutrição · Comportamento · Bem-estar
          </p>
        </div>
      </div>
      <div className="mt-6 h-[2px] w-full overflow-hidden bg-white/10">
        <div
          style={{ width: `${progress}%` }}
          className="h-full bg-[#2A4E8E] transition-all duration-75"
        />
      </div>
    </div>
  );
}
