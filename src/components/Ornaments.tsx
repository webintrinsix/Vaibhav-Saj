'use client';

import React, { useEffect, useRef, useState } from 'react';
import { IMAGES } from '../data/storeData';

/**
 * Thin antique-gold hairline divider with a tiny lotus/diamond motif at centre.
 */
export const GoldDivider: React.FC<{
  variant?: 'light' | 'dark';
  className?: string;
}> = ({ variant = 'light', className = '' }) => {
  const lineColor =
    variant === 'dark' ? 'rgba(223, 180, 88, 0.32)' : 'rgba(185, 132, 35, 0.35)';
  const iconColor = variant === 'dark' ? '#DFB458' : '#B98423';

  return (
    <div
      className={`flex items-center justify-center gap-4 w-full max-w-md mx-auto ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1" style={{ backgroundColor: lineColor }} />
      <svg
        width="26"
        height="14"
        viewBox="0 0 26 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Minimal lotus / Peshwai diamond motif */}
        <path
          d="M13 1.5L16.2 7L13 12.5L9.8 7L13 1.5Z"
          stroke={iconColor}
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M9.8 7C7.6 5.2 5.4 5.4 3.5 7C5.4 8.6 7.6 8.8 9.8 7Z"
          stroke={iconColor}
          strokeWidth="0.9"
          fill="none"
        />
        <path
          d="M16.2 7C18.4 5.2 20.6 5.4 22.5 7C20.6 8.6 18.4 8.8 16.2 7Z"
          stroke={iconColor}
          strokeWidth="0.9"
          fill="none"
        />
        <circle cx="13" cy="7" r="1.2" fill={iconColor} />
      </svg>
      <span className="h-px flex-1" style={{ backgroundColor: lineColor }} />
    </div>
  );
};

/**
 * Subtle Kolhapuri / paisley corner ornament kept at 4-6% opacity for quiet luxury.
 */
export const PaisleyCorner: React.FC<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  tone?: 'gold' | 'burgundy';
}> = ({ position, tone = 'burgundy' }) => {
  const posClasses: Record<typeof position, string> = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0 -scale-x-100',
    'bottom-left': 'bottom-0 left-0 -scale-y-100',
    'bottom-right': 'bottom-0 right-0 -scale-x-100 -scale-y-100',
  };

  const strokeColor = tone === 'gold' ? '#DFB458' : '#550000';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      className={`pointer-events-none select-none absolute w-32 h-32 md:w-44 md:h-44 opacity-[0.055] ${posClasses[position]}`}
    >
      <path
        d="M8 8C64 8 112 34 112 88C112 118 88 136 64 128C44 121 38 98 52 84C64 72 82 78 82 92"
        stroke={strokeColor}
        strokeWidth="1.4"
      />
      <path
        d="M8 8C8 64 34 112 88 112"
        stroke={strokeColor}
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <path
        d="M18 18C52 18 84 42 84 74C84 92 70 104 54 98"
        stroke={strokeColor}
        strokeWidth="1"
      />
      <circle cx="28" cy="28" r="3" stroke={strokeColor} strokeWidth="1" />
      <circle cx="132" cy="24" r="2.2" fill={strokeColor} />
      <circle cx="24" cy="132" r="2.2" fill={strokeColor} />
      <path
        d="M126 42L134 34L142 42L134 50L126 42Z"
        stroke={strokeColor}
        strokeWidth="1"
      />
      <path
        d="M42 126L50 134L42 142L34 134L42 126Z"
        stroke={strokeColor}
        strokeWidth="1"
      />
    </svg>
  );
};

/**
 * Scroll-reveal wrapper: 16px fade-up with configurable 80ms stagger delay,
 * easing cubic-bezier(0.22, 1, 0.36, 1). Respects prefers-reduced-motion.
 */
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  delayIndex?: number;
  className?: string;
}> = ({ children, delayIndex = 0, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
        transitionProperty: 'opacity, transform',
        transitionDuration: '620ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${Math.min(delayIndex, 8) * 80}ms`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Resilient image component with explicit dimensions, lazy-loading, focal crop,
 * and styled heirloom fallback so no broken image frame can ever appear.
 */
export const SafeImage: React.FC<{
  imageKey: keyof typeof IMAGES;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  altOverride?: string;
}> = ({ imageKey, width = 800, height = 1000, priority = false, className = '', altOverride }) => {
  const [failed, setFailed] = useState(false);
  const asset = IMAGES[imageKey];

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F0EFEA] via-[#EAE8E1] to-[#E2DFD5] text-[#550000] p-6 text-center ${className}`}
        role="img"
        aria-label={altOverride || asset.alt}
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="mb-2 opacity-60">
          <path d="M14 3L19 14L14 25L9 14L14 3Z" stroke="#B98423" strokeWidth="1.2" />
          <circle cx="14" cy="14" r="2.2" fill="#B98423" />
        </svg>
        <span className="font-serif-display text-sm tracking-wide">Vaibhai Saj</span>
      </div>
    );
  }

  return (
    <img
      src={asset.url}
      alt={altOverride || asset.alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition: asset.objectPosition || '50% 50%' }}
      className={className}
    />
  );
};
