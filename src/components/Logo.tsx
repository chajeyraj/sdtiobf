import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export default function Logo({ className = '', size = 'md', showText = false }: LogoProps) {
  // Sizing map for responsive scaling
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-24 h-16',
    lg: 'w-48 h-32',
    xl: 'w-full max-w-2xl aspect-[3/2]',
  };

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 1000 660"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${sizeClasses[size]} transition-all duration-300 drop-shadow-[0_0_15px_rgba(212,175,55,0.15)]`}
      >
        <defs>
          {/* Real Metallic Gold Gradient with multi-stops for realistic sheen */}
          <linearGradient id="goldSheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4D0" />
            <stop offset="20%" stopColor="#E2BA6E" />
            <stop offset="40%" stopColor="#B5893D" />
            <stop offset="60%" stopColor="#F5D797" />
            <stop offset="80%" stopColor="#9C6D23" />
            <stop offset="100%" stopColor="#D9B160" />
          </linearGradient>

          {/* Deep Luxurious Red Gradient for the Letters */}
          <linearGradient id="luxuryRed" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D32F2F" />
            <stop offset="30%" stopColor="#8B0000" />
            <stop offset="70%" stopColor="#4A0000" />
            <stop offset="100%" stopColor="#1A0000" />
          </linearGradient>

          {/* Golden glow filter for premium HUD feel */}
          <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* ==================== LEFT WING ==================== */}
        <g id="left-wing" transform="translate(0, 0)">
          {/* Feather 1 (Top / longest) */}
          <path
            d="M 280 250 C 230 180, 150 110, 80 70 C 100 130, 160 210, 290 280 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 2 */}
          <path
            d="M 285 270 C 210 200, 130 140, 85 110 C 100 165, 165 240, 295 295 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 3 */}
          <path
            d="M 290 290 C 200 220, 120 170, 90 150 C 110 200, 175 270, 298 310 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 4 */}
          <path
            d="M 293 310 C 190 245, 115 200, 100 190 C 120 235, 180 300, 298 325 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 5 */}
          <path
            d="M 295 330 C 185 275, 120 230, 110 225 C 130 265, 190 320, 295 340 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 6 */}
          <path
            d="M 290 350 C 180 300, 130 260, 125 258 C 145 295, 200 340, 285 360 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 7 */}
          <path
            d="M 280 370 C 180 330, 145 295, 142 293 C 160 325, 210 365, 275 378 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 8 */}
          <path
            d="M 270 390 C 180 360, 160 330, 158 328 C 175 355, 215 385, 260 395 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 9 (Shortest) */}
          <path
            d="M 255 405 C 185 385, 175 365, 174 364 C 188 385, 218 405, 248 410 Z"
            fill="url(#goldSheen)"
          />
        </g>

        {/* ==================== RIGHT WING ==================== */}
        {/* We flip the left wing paths symmetrically to ensure pixel-perfection */}
        <g id="right-wing" transform="translate(1000, 0) scale(-1, 1)">
          {/* Feather 1 (Top / longest) */}
          <path
            d="M 280 250 C 230 180, 150 110, 80 70 C 100 130, 160 210, 290 280 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 2 */}
          <path
            d="M 285 270 C 210 200, 130 140, 85 110 C 100 165, 165 240, 295 295 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 3 */}
          <path
            d="M 290 290 C 200 220, 120 170, 90 150 C 110 200, 175 270, 298 310 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 4 */}
          <path
            d="M 293 310 C 190 245, 115 200, 100 190 C 120 235, 180 300, 298 325 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 5 */}
          <path
            d="M 295 330 C 185 275, 120 230, 110 225 C 130 265, 190 320, 295 340 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 6 */}
          <path
            d="M 290 350 C 180 300, 130 260, 125 258 C 145 295, 200 340, 285 360 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 7 */}
          <path
            d="M 280 370 C 180 330, 145 295, 142 293 C 160 325, 210 365, 275 378 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 8 */}
          <path
            d="M 270 390 C 180 360, 160 330, 158 328 C 175 355, 215 385, 260 395 Z"
            fill="url(#goldSheen)"
          />
          {/* Feather 9 (Shortest) */}
          <path
            d="M 255 405 C 185 385, 175 365, 174 364 C 188 385, 218 405, 248 410 Z"
            fill="url(#goldSheen)"
          />
        </g>

        {/* ==================== CENTRAL CAMERA FRAME ==================== */}
        <g id="camera-body">
          {/* Outer Rounded Camera Frame Silhouette with Gold Stroke */}
          <path
            d="M 320 220 
               L 410 220 
               C 420 220, 425 210, 430 190 
               C 440 165, 460 165, 470 165 
               L 530 165 
               C 540 165, 560 165, 570 190 
               C 575 210, 580 220, 590 220 
               L 680 220 
               C 705 220, 705 240, 705 260 
               L 705 570 
               C 705 590, 680 590, 680 590 
               L 320 590 
               C 320 590, 295 590, 295 570 
               L 295 260 
               C 295 240, 320 220, 320 220 Z"
            stroke="url(#goldSheen)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Inner Decorative Accent Lines on Camera Panel */}
          <path
            d="M 330 295 L 390 295 C 400 295, 405 290, 405 280 L 405 265"
            stroke="url(#goldSheen)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 670 295 L 610 295 C 600 295, 595 290, 595 280 L 595 265"
            stroke="url(#goldSheen)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 330 550 L 360 550 C 370 550, 375 545, 375 535 L 375 520"
            stroke="url(#goldSheen)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 670 550 L 640 550 C 630 550, 625 545, 625 535 L 625 520"
            stroke="url(#goldSheen)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* ==================== THE LENS (CENTER) ==================== */}
          <g id="camera-lens" transform="translate(500, 385)">
            {/* Outer Lens Rim */}
            <circle cx="0" cy="0" r="115" stroke="url(#goldSheen)" strokeWidth="12" />
            {/* Inner Lens Ring */}
            <circle cx="0" cy="0" r="95" stroke="url(#goldSheen)" strokeWidth="5" />
            {/* Middle Lens Groove */}
            <circle cx="0" cy="0" r="75" stroke="url(#goldSheen)" strokeWidth="2" />

            {/* Central Golden Eye / Iris (Shutter sphere) */}
            <circle cx="0" cy="0" r="54" fill="url(#goldSheen)" />

            {/* Futuristic Eye Shutter / Blade overlays */}
            <g id="iris-blades" stroke="#1A1105" strokeWidth="2.5">
              {/* Shutter eye pupil */}
              <circle cx="26" cy="-8" r="16" fill="#110C05" stroke="url(#goldSheen)" strokeWidth="3" />
              <path d="M 0 -54 C -15 -35, -30 -15, -26 8 C -24 20, -10 32, 10 32" fill="none" />
              <path d="M -38 -38 L -15 -15" />
              <path d="M 38 -38 L 15 -15" />
              <path d="M -48 24 L -20 10" />
              <path d="M 48 24 L 20 10" />
              {/* Shutter details */}
              <path d="M 26 -8 L 48 -24" stroke="url(#goldSheen)" strokeWidth="2.5" />
              <path d="M 26 -8 L 52 -12" stroke="url(#goldSheen)" strokeWidth="2" />
              <path d="M 26 -8 L 44 4" stroke="url(#goldSheen)" strokeWidth="1.5" />
            </g>
          </g>
        </g>

        {/* ==================== THE S, B, F LETTERS ==================== */}
        {/*
          S: Left of Lens, Red luxury gradient, gold border.
          B: Above Lens, Red luxury gradient, gold border.
          F: Right of Lens, Red luxury gradient, gold border.
        */}
        <g id="letters" filter="url(#goldGlow)">
          {/* Letter S (Left side of lens) */}
          <text
            x="350"
            y="435"
            fontFamily="'Georgia', 'Cinzel', 'Times New Roman', serif"
            fontSize="155"
            fontWeight="900"
            fill="url(#luxuryRed)"
            stroke="url(#goldSheen)"
            strokeWidth="5"
            textAnchor="middle"
            letterSpacing="0"
          >
            S
          </text>

          {/* Letter B (Top center above lens) */}
          <text
            x="500"
            y="290"
            fontFamily="'Georgia', 'Cinzel', 'Times New Roman', serif"
            fontSize="180"
            fontWeight="900"
            fill="url(#luxuryRed)"
            stroke="url(#goldSheen)"
            strokeWidth="6"
            textAnchor="middle"
          >
            B
          </text>

          {/* Letter F (Right side of lens) */}
          <text
            x="650"
            y="435"
            fontFamily="'Georgia', 'Cinzel', 'Times New Roman', serif"
            fontSize="155"
            fontWeight="900"
            fill="url(#luxuryRed)"
            stroke="url(#goldSheen)"
            strokeWidth="5"
            textAnchor="middle"
          >
            F
          </text>
        </g>
      </svg>

      {/* ==================== TYPOGRAPHY (BOTTOM) ==================== */}
      {showText && (
        <div className="mt-8 text-center space-y-4 max-w-3xl px-4 select-none">
          {/* STUDIO BRIGHT FOCUS in a compressed bold elegant display font */}
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[0.18em] text-white uppercase leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
            STUDIO BRIGHT FOCUS
          </h2>

          {/* CAPTURE MOMENTS CREATE MEMORIES in a sleek stylized cursive/script spacing */}
          <p className="text-brand-cyan font-serif text-sm sm:text-base md:text-lg italic tracking-[0.3em] font-medium opacity-90">
            C a p t u r e &nbsp; M o m e n t s &nbsp; C r e a t e &nbsp; M e m o r i e s
          </p>

          {/* PHOTOGRAPHY & VIDEOGRAPHY */}
          <div className="flex items-center justify-center gap-4 pt-1">
            <span className="h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent w-16 sm:w-24 md:w-32" />
            <p className="font-mono text-[10px] sm:text-xs md:text-sm text-gray-400 tracking-[0.55em] font-light uppercase">
              PHOTOGRAPHY &amp; VIDEOGRAPHY
            </p>
            <span className="h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent w-16 sm:w-24 md:w-32" />
          </div>
        </div>
      )}
    </div>
  );
}
