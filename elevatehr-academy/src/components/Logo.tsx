import React from 'react';
import { ACADEMY_IMAGES } from '../assets/images';

interface LogoProps {
  className?: string;
  size?: number;
  useVector?: boolean;
}

export default function Logo({ className = '', size = 120, useVector = false }: LogoProps) {
  // If useVector is false and an image asset is configured, render the image file
  if (!useVector && ACADEMY_IMAGES.logo) {
    return (
      <img
        src={ACADEMY_IMAGES.logo}
        alt="ElevateHR Academy Logo"
        width={size}
        height={size}
        className={`object-contain select-none shrink-0 ${className}`}
        style={{ width: size, height: size }}
        referrerPolicy="no-referrer"
      />
    );
  }

  // Unique IDs for SVG text paths to prevent any duplication conflicts
  const topTextPathId = "logo-top-text-path";
  const bottomTextPathId = "logo-bottom-text-path";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 500"
      className={`select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Definitions for Text Paths */}
      <defs>
        {/* Path for ELEVATEHR top text (clockwise, inside the outer ring) */}
        <path
          id={topTextPathId}
          d="M 65 250 A 185 185 0 0 1 435 250"
          fill="none"
        />
        {/* Path for bottom subtitle text (clockwise, along the outer ring) */}
        <path
          id={bottomTextPathId}
          d="M 435 250 A 185 185 0 0 1 65 250"
          fill="none"
        />
        
        {/* Drop shadow filter for professional depth */}
        <filter id="logo-drop-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#06183a" floodOpacity="0.2" />
        </filter>

        {/* Gradient for Gold accents */}
        <linearGradient id="logo-gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3B0" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#AA7C11" />
        </linearGradient>
      </defs>

      {/* --- Outer Ring Background --- */}
      <circle cx="250" cy="250" r="230" fill="#0B3D91" stroke="url(#logo-gold-gradient)" strokeWidth="12" filter="url(#logo-drop-shadow)" />

      {/* --- Inner Circle Divider --- */}
      <circle cx="250" cy="250" r="172" fill="#0B3D91" stroke="url(#logo-gold-gradient)" strokeWidth="4" />

      {/* --- Middle Ring Fill (Off-white contrast band) --- */}
      <circle cx="250" cy="250" r="170" fill="#FFFFFF" />

      {/* --- Deep Navy Inner Center --- */}
      <circle cx="250" cy="250" r="118" fill="#0B3D91" stroke="url(#logo-gold-gradient)" strokeWidth="4" />

      {/* --- Curved Text: ELEVATEHR (Top of white band) --- */}
      <text fill="#0B3D91" fontSize="42" fontWeight="900" fontFamily="'Poppins', sans-serif" letterSpacing="6">
        <textPath href={`#${topTextPathId}`} startOffset="50%" textAnchor="middle">
          ELEVATEHR
        </textPath>
      </text>

      {/* --- Left & Right Accent Stars --- */}
      {/* Left Star */}
      <path
        d="M 75 250 L 78 240 L 88 240 L 80 246 L 83 256 L 75 250"
        fill="url(#logo-gold-gradient)"
        transform="translate(-10, -5) scale(1.4) rotate(-15 75 250)"
      />
      {/* Right Star */}
      <path
        d="M 425 250 L 428 240 L 438 240 L 430 246 L 433 256 L 425 250"
        fill="url(#logo-gold-gradient)"
        transform="translate(-162, -100) scale(1.4) rotate(15 425 250)"
      />

      {/* --- Curved Text: Subtitle Ring (Bottom of white band) --- */}
      <text fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="'Poppins', sans-serif" letterSpacing="1.5">
        <textPath href={`#${bottomTextPathId}`} startOffset="50%" textAnchor="middle">
          PERSONALITY DEVELOPMENT  |  JOB PLACEMENT  |  SELF STUDY LIBRARY
        </textPath>
      </text>

      {/* --- Inner Circle Icons & Artwork --- */}

      {/* Bar Chart (representing professional growth) */}
      <g fill="#0B3D91" opacity="0.9" transform="translate(195, 205)">
        <rect x="0" y="32" width="10" height="18" fill="#FFFFFF" rx="1" />
        <rect x="14" y="24" width="10" height="26" fill="#FFFFFF" rx="1" />
        <rect x="28" y="14" width="10" height="36" fill="#FFFFFF" rx="1" />
        <rect x="42" y="4" width="10" height="46" fill="#FFFFFF" rx="1" />
        <rect x="56" y="-6" width="10" height="56" fill="#FFFFFF" rx="1" />
      </g>

      {/* Upward Growth Arrow (Gold) */}
      <path
        d="M 215 242 C 235 220, 260 170, 318 160 M 318 160 L 295 168 M 318 160 L 310 183"
        fill="none"
        stroke="url(#logo-gold-gradient)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon
        points="322,154 326,160 310,185 300,181"
        fill="url(#logo-gold-gradient)"
        transform="translate(-4, -1)"
      />

      {/* Reaching Student Silhouette (Success theme) */}
      <g transform="translate(205, 158)">
        {/* Head */}
        <circle cx="28" cy="-10" r="10" fill="#FFFFFF" />
        {/* Arms and body stretching to the star */}
        <path
          d="M 8 18 C 12 5, 24 -2, 28 -2 C 34 -2, 42 2, 54 -18 C 48 -14, 38 10, 34 10 C 31 10, 22 18, 14 36 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 14 36 L 24 38 L 28 20 C 28 20, 20 18, 14 36 Z"
          fill="#FFFFFF"
        />
      </g>

      {/* Big Gold Star at target position */}
      <polygon
        points="290,125 294,113 306,113 296,121 300,133 290,125"
        fill="url(#logo-gold-gradient)"
        transform="translate(-2, 2) scale(1.2)"
      />

      {/* Open Book at the bottom center of inner ring */}
      <g transform="translate(192, 260)" fill="url(#logo-gold-gradient)">
        {/* Book Left Page */}
        <path d="M 58 16 C 42 12, 18 15, 2 20 L 2 34 C 18 29, 42 26, 58 30 Z" />
        {/* Book Right Page */}
        <path d="M 58 30 C 74 26, 98 29, 114 34 L 114 20 C 98 15, 74 12, 58 16 Z" fill="#D4AF37" />
        {/* Center line spine */}
        <rect x="56" y="16" width="4" height="15" fill="#FFFFFF" />
      </g>

      {/* --- Inner Text block: LEARN • GROW • SUCCEED --- */}
      <g transform="translate(142, 315)">
        <line x1="0" y1="6" x2="32" y2="6" stroke="url(#logo-gold-gradient)" strokeWidth="2" />
        <text x="108" y="11" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="'Poppins', sans-serif" letterSpacing="1.2" textAnchor="middle">
          LEARN  •  GROW  •  SUCCEED
        </text>
        <line x1="184" y1="6" x2="216" y2="6" stroke="url(#logo-gold-gradient)" strokeWidth="2" />
      </g>

      {/* --- Inner Text block: ACADEMY --- */}
      <text x="250" y="360" fill="#FFFFFF" fontSize="28" fontWeight="900" fontFamily="'Poppins', sans-serif" letterSpacing="3.5" textAnchor="middle">
        ACADEMY
      </text>
    </svg>
  );
}
