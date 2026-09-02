import React from 'react';

// Custom inline SVG icons for ABS Website
// Geometric, clean, stroke-based, no emojis, no lucide

const IconWrapper = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`w-6 h-6 ${className}`}
  >
    {children}
  </svg>
);

export const PlaneIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.6L3 8l6 4-3 3-3-1-2 2 4 4 4 4 2-2-1-3 3-3 4 6l1.2-.7c.4-.2.7-.6.6-1.1Z"/>
  </IconWrapper>
);

export const CarIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H9.3a2 2 0 0 0-1.6.8L5 11l-5.16.86a1 1 0 0 0-.84.99V16h3m14 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM7 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/>
  </IconWrapper>
);

export const TruckIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M10 17h4V5H2v12h3m10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-12 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z"/>
    <path d="M14 9h4l2 3v5h-2"/>
  </IconWrapper>
);

export const GlobeIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    <path d="M2 12h20"/>
  </IconWrapper>
);

export const ShipIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>
    <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/>
    <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/>
    <path d="M12 10v4"/>
  </IconWrapper>
);

export const BookIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
  </IconWrapper>
);

export const TargetIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="6"/>
    <circle cx="12" cy="12" r="2"/>
  </IconWrapper>
);

export const DumbbellIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M14.4 14.4 9.6 9.6M18.65 21.35a2 2 0 0 1-2.83 0l-7.07-7.07a2 2 0 0 1 0-2.83M2.65 5.35a2 2 0 0 1 2.83 0l7.07 7.07a2 2 0 0 1 0 2.83"/>
    <path d="m2 2 5 5M22 22l-5-5"/>
    <path d="m14 18 4 4M6 2l4 4"/>
  </IconWrapper>
);

export const ShoppingBagIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
    <path d="M3 6h18"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </IconWrapper>
);

export const ScissorsIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <circle cx="6" cy="6" r="3"/>
    <circle cx="6" cy="18" r="3"/>
    <line x1="20" x2="8.12" y1="4" y2="15.88"/>
    <line x1="14.47" x2="20" y1="14.48" y2="20"/>
    <line x1="8.12" x2="12" y1="8.12" y2="12"/>
  </IconWrapper>
);

export const FlaskIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M10 2v7.31M14 9.31V2M8.5 2h7M14 9.31 22 20a1.8 1.8 0 0 1-1.4 2.87H3.4A1.8 1.8 0 0 1 2 20l8-10.69"/>
    <path d="M8 15h8"/>
  </IconWrapper>
);

export const HardHatIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/>
    <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/>
    <path d="M4 15v-3a6 6 0 0 1 6-6h0"/>
    <path d="M14 6h0a6 6 0 0 1 6 6v3"/>
  </IconWrapper>
);

export const BuildingIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2"/>
    <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>
  </IconWrapper>
);

export const PickaxeIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="m14 10 7-7M5.884 15.688 2 22l6.312-3.884"/>
    <path d="M8 9.5 9.5 8M15 6l3 3M6 15l3 3"/>
    <path d="M11 20a10 10 0 0 0 9-9c-2-2-5-2-9-1-1-4-1-7-3-9a10 10 0 0 0-9 9c2 2 5 2 9 1 1 4 1 7 3 9Z"/>
  </IconWrapper>
);

export const UsersIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </IconWrapper>
);

export const BriefcaseIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
  </IconWrapper>
);

export const PrinterIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
    <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/>
    <rect width="12" height="8" x="6" y="14"/>
  </IconWrapper>
);

export const LeafIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
  </IconWrapper>
);

export const ScissorsYardIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M6 2v14M18 2v14M2 10h20M2 14h20M6 22a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM18 22a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"/>
  </IconWrapper>
);

export const TrashIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>
  </IconWrapper>
);

export const CalendarIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
    <line x1="16" x2="16" y1="2" y2="6"/>
    <line x1="8" x2="8" y1="2" y2="6"/>
    <line x1="3" x2="21" y1="10" y2="10"/>
  </IconWrapper>
);

export const MusicIcon = ({ className }: { className?: string }) => (
  <IconWrapper className={className}>
    <path d="M9 18V5l12-2v13"/>
    <circle cx="6" cy="18" r="3"/>
    <circle cx="18" cy="16" r="3"/>
  </IconWrapper>
);
