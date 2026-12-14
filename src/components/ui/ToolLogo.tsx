import React from 'react';

interface ToolLogoProps {
  name: string;
  className?: string;
}

export const ToolLogo: React.FC<ToolLogoProps> = ({ name, className = 'w-8 h-8' }) => {
  switch (name) {
    case 'ChatGPT':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.2 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.08Zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.48 4.48 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.86L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.66Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.4.68v6.72Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z"
            fill="#10A37F"
          />
        </svg>
      );

    case 'Claude':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <g stroke="#D97757" strokeWidth="2.1" strokeLinecap="round">
            <line x1="12" y1="2.2" x2="12" y2="21.8" />
            <line x1="2.2" y1="12" x2="21.8" y2="12" />
            <line x1="5.1" y1="5.1" x2="18.9" y2="18.9" />
            <line x1="18.9" y1="5.1" x2="5.1" y2="18.9" />
            <line x1="8.2" y1="3" x2="15.8" y2="21" />
            <line x1="21" y1="8.2" x2="3" y2="15.8" />
          </g>
          <circle cx="12" cy="12" r="2.6" fill="#D97757" />
        </svg>
      );

    case 'Canva':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="canvaGrad" x1="0" y1="0" x2="24" y2="24">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="55%" stopColor="#5A32FA" />
              <stop offset="100%" stopColor="#8B3DFF" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10.5" fill="url(#canvaGrad)" />
          <path
            d="M15.4 8.7c-.75-.62-1.78-.9-2.88-.72-2.2.36-3.95 2.38-4.08 4.62-.12 2.15 1.38 3.62 3.32 3.45 1.25-.11 2.34-.78 3.16-1.78"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Lovable':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="lovableGrad" x1="2" y1="3" x2="22" y2="21">
              <stop offset="0%" stopColor="#FF6B4A" />
              <stop offset="48%" stopColor="#FF3B7F" />
              <stop offset="100%" stopColor="#5E6AD2" />
            </linearGradient>
          </defs>
          <path
            d="M12 20.5s-7.4-4.7-9.2-9.1C1.3 7.8 3.6 4 7.3 4c2.1 0 3.8 1.1 4.7 2.7C12.9 5.1 14.6 4 16.7 4c3.7 0 6 3.8 4.5 7.4-1.8 4.4-9.2 9.1-9.2 9.1Z"
            fill="url(#lovableGrad)"
          />
        </svg>
      );

    case 'Antigravity':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="agyGrad" x1="3" y1="20" x2="21" y2="4">
              <stop offset="0%" stopColor="#F16B0D" />
              <stop offset="100%" stopColor="#60A5FA" />
            </linearGradient>
          </defs>
          <path
            d="M12 3L4.2 20h3.3l1.6-3.7h5.8l1.6 3.7h3.3L12 3Zm-1.7 10.4L12 9.3l1.7 4.1h-3.4Z"
            fill="url(#agyGrad)"
          />
          <ellipse
            cx="12"
            cy="13.5"
            rx="9.5"
            ry="3.1"
            transform="rotate(-18 12 13.5)"
            stroke="#FFFFFF"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
        </svg>
      );

    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L22 20.5H2L12 3Z" fill="#FFFFFF" />
        </svg>
      );

    case 'Webflow':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#146EF5" />
          <path
            d="M17.8 8.2l-2.3 7.6h-2.1l-1-4.3-1.8 4.3H8.5L6.2 8.2h2.2l1.2 4.8 1.9-4.8h1.9l1 4.8 1.3-4.8h2.1Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'Three.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 4l16 4.6L8.6 20 4 4Z"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.8 5.7l4.4 9.5L5.8 11l4-5.3Z"
            stroke="#F16B0D"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11.2" r="1.3" fill="#FFFFFF" />
        </svg>
      );

    case 'GSAP':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#0AE448" fillOpacity="0.16" stroke="#0AE448" strokeWidth="1.5" />
          <path
            d="M16.2 9.2A5.2 5.2 0 1 0 17 13h-4.5v-2h6.3"
            stroke="#0AE448"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'SurveyMonkey':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="#00BF6F" />
          <circle cx="9.2" cy="10.5" r="1.4" fill="#070707" />
          <circle cx="14.8" cy="10.5" r="1.4" fill="#070707" />
          <path
            d="M8.5 14.8c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2"
            stroke="#070707"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return (
        <span className="text-xs font-mono text-[#F16B0D]">
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
};
