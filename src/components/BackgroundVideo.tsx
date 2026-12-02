'use client'

import { useEffect, useRef, useState } from 'react';

type VideoSources = { webm: string; mp4: string };

const DESKTOP_SOURCES: VideoSources = { webm: '/kling_2.webm', mp4: '/kling_2_h264.mp4' };
// Облегчённая версия для телефонов: центральный кроп 640x820 (~0.5 MB)
const MOBILE_SOURCES: VideoSources = { webm: '/kling_2_mobile.webm', mp4: '/kling_2_mobile.mp4' };

export const BackgroundVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [sources, setSources] = useState<VideoSources | null>(null);

  // Выбор файла видео (или отказ от видео) — только на клиенте
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = connection?.saveData === true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Режим экономии трафика или «уменьшение движения» — оставляем статичный фон
    if (saveData || reducedMotion) return;

    const isPhone = window.innerWidth < 768 && window.innerHeight > window.innerWidth;
    setSources(isPhone ? MOBILE_SOURCES : DESKTOP_SOURCES);
  }, []);

  // Запуск воспроизведения
  useEffect(() => {
    if (!sources) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playbackRate = 0.6;

    const tryPlay = () => {
      video.play()
        .then(() => setIsVisible(true))
        .catch(() => {}); // autoplay заблокирован (напр. iOS Low Power) — остаётся статичный фон
    };

    const handleCanPlay = () => tryPlay();

    // Повторная попытка при первом взаимодействии (если браузер заблокировал autoplay)
    const handleInteraction = () => {
      if (video.paused) tryPlay();
    };

    // При возврате на вкладку
    const handleVisibility = () => {
      if (!document.hidden && video.paused) tryPlay();
    };

    video.addEventListener('canplay', handleCanPlay, { once: true });
    document.addEventListener('click', handleInteraction, { once: true });
    document.addEventListener('touchstart', handleInteraction, { once: true, passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    // Если видео уже готово
    if (video.readyState >= 3) tryPlay();

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [sources]);

  return (
    <div
      className="overflow-hidden"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
      }}
    >
      {/* Статичный фон — виден пока видео загружается или если видео отключено */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/hautpflege-behandlung.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Видео фон */}
      {sources && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover"
          style={{
            filter: 'brightness(1.1) contrast(0.95)',
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 1.5s ease-in-out',
          }}
        >
          <source src={sources.webm} type="video/webm" />
          <source src={sources.mp4} type="video/mp4" />
        </video>
      )}

      {/* Gradient overlay для читаемости текста */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(255,250,245,0.3) 0%, rgba(245,235,220,0.3) 50%, rgba(235,220,200,0.3) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,250,245,0.4) 0%, transparent 70%)',
        }}
      />
    </div>
  );
};
