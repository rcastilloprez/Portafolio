import {
  BarChart3,
  Bot,
  Cpu,
  Globe,
  Layers,
  Network,
  Sparkles,
  Zap,
} from 'lucide-react';

export type TechIconKey =
  | 'javascript'
  | 'typescript'
  | 'java'
  | 'python'
  | 'c'
  | 'cpp'
  | 'react'
  | 'nextjs'
  | 'tailwind'
  | 'reactrouter'
  | 'tanstack'
  | 'zustand'
  | 'shadcn'
  | 'nodejs'
  | 'express'
  | 'postgresql'
  | 'web'
  | 'systems'
  | 'datascience'
  | 'pandas'
  | 'seaborn'
  | 'sklearn'
  | 'oracle'
  | 'networking'
  | 'electronics'
  | 'electricity'
  | 'git'
  | 'vscode'
  | 'ai'
  | 'figma'
  | 'stitch'
  | 'microsoft'
  | 'excel'
  | 'word'
  | 'powerpoint'
  | 'access';

interface TechIconProps {
  name: TechIconKey;
  className?: string;
}

export function TechIcon({ name, className = 'w-6 h-6' }: TechIconProps) {
  switch (name) {
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#F7DF1E" />
          <path
            d="M19.8 24.1c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.9-.7-1.2-1.8-1.7l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.8.6 3.6 2l-2 1.3c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.3-1.8 3.5-4.2 3.5-2.3 0-3.9-1.1-4.6-2.6l2.1-1.2zm-9 .3c.4.7.8 1.3 1.7 1.3.8 0 1.4-.3 1.4-1.7V15.5h2.6v8.6c0 2.6-1.5 3.8-3.8 3.8-2 0-3.2-1.1-3.8-2.3l1.9-1.2z"
            fill="#111418"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#3178C6" />
          <path
            d="M17.3 17.5h-3.1v9h-2.5v-9H8.6v-2.2h8.7v2.2zm1.8 6.8c.7.6 1.7 1 2.9 1 1.1 0 1.8-.4 1.8-1.1 0-.7-.5-1-1.9-1.5l-.8-.3c-1.8-.6-2.8-1.5-2.8-3.2 0-1.9 1.5-3.2 3.9-3.2 1.4 0 2.6.4 3.4 1.1l-1.1 1.8c-.6-.5-1.4-.8-2.3-.8-1 0-1.5.4-1.5 1 0 .6.4 1 1.7 1.4l.8.3c2 .7 3 1.6 3 3.4 0 2.1-1.6 3.4-4.2 3.4-1.7 0-3.1-.5-4-1.4l1.1-1.9z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#EA2D2E" fillOpacity="0.12" />
          <path
            d="M13.2 22.8s-1.1.6.8.8c2.3.3 3.5.2 6-.3 0 0 .7.4 1.6.8-5.7 2.4-12.8-.1-8.4-1.3zm-.7-3.2s-1.2.9.6 1.1c2.4.3 4.3.3 7.6-.4 0 0 .5.5 1.2.7-6.8 2-14.3.2-9.4-1.4z"
            fill="#0074BD"
          />
          <path
            d="M17.3 14.9c1.4 1.6-.4 3-.4 3s3.5-1.8 1.9-4.1c-1.5-2.1-2.6-3.1 3.6-6.7 0 0-9.8 2.4-5.1 7.8z"
            fill="#EA2D2E"
          />
          <path
            d="M23.5 24.8s.8.7-.9 1.2c-3.3 1-13.7 1.3-16.6 0-1-.5.9-1.1 1.5-1.2.6-.1 1-.1 1-.1-1.2-.8-7.5 1.6-3.2 2.3 11.6 1.9 21.1-.8 18.2-2.2zm-9.8-8.7s-5.2 1.2-1.8 1.7c1.4.2 4.2.1 6.8-.1 2.1-.2 4.3-.6 4.3-.6s-.8.3-1.3.7c-5.3 1.4-15.5.7-12.6-.7 2.5-1.2 4.6-1 4.6-1z"
            fill="#0074BD"
          />
          <path
            d="M18.6 5.2c1.2 4.6-4.2 6-4.2 6s4.1-2.1 2.7-4.8c-1.1-2-1.9-2.8 1.5-1.2z"
            fill="#EA2D2E"
          />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M15.9 5c-4.7 0-4.4 2-4.4 2v2.1h4.5v.7H9.7S6.5 9.4 6.5 14.3s2.8 4.7 2.8 4.7h1.7v-2.3s-.1-2.8 2.7-2.8h4.6s2.6 0 2.6-2.5V7.5S21.3 5 15.9 5zm-2.5 1.5a.9.9 0 110 1.8.9.9 0 010-1.8z"
            fill="#3776AB"
          />
          <path
            d="M16.1 27c4.7 0 4.4-2 4.4-2v-2.1H16v-.7h6.3s3.2.4 3.2-4.5-2.8-4.7-2.8-4.7H21v2.3s.1 2.8-2.7 2.8h-4.6s-2.6 0-2.6 2.5v3.9S10.7 27 16.1 27zm2.5-1.5a.9.9 0 110-1.8.9.9 0 010 1.8z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'c':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <polygon points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5" fill="#283593" />
          <path
            d="M21.2 19.3a6.5 6.5 0 110-6.6l-2.6 1.5a3.5 3.5 0 100 3.6l2.6 1.5z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'cpp':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <polygon points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5" fill="#00599C" />
          <path
            d="M18.6 19.1a5.7 5.7 0 110-6.2l-2.2 1.3a3.1 3.1 0 100 3.6l2.2 1.3z"
            fill="#FFFFFF"
          />
          <path
            d="M20.5 15.2h1.2V14h1v1.2h1.2v1h-1.2v1.2h-1v-1.2h-1.2v-1zm4 0h1.2V14h1v1.2h1.2v1h-1.2v1.2h-1v-1.2h-1.2v-1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.4" fill="#0EA5E9" />
          <g fill="none" stroke="#0EA5E9" strokeWidth="1.6">
            <ellipse cx="16" cy="16" rx="11.5" ry="4.6" />
            <ellipse cx="16" cy="16" rx="11.5" ry="4.6" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="11.5" ry="4.6" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );

    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="currentColor" className="text-[var(--text-primary)]" />
          <path
            d="M11.5 22V10.5l10.2 12.8M20.5 10.5v7"
            fill="none"
            stroke="currentColor"
            className="text-[var(--bg-canvas)]"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M16 9c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3.1 6.4 3.1 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1-2.7-1.9C21 10.7 19.4 9 16 9zm-7 8.5c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3.1 6.4 3.1 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1-2.7-1.9-1.4-1.4-3-3.1-6.4-3.1z"
            fill="#06B6D4"
          />
        </svg>
      );

    case 'reactrouter':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="9" cy="21" r="3" fill="#CA4245" />
          <circle cx="23" cy="21" r="3" fill="#CA4245" />
          <circle cx="16" cy="11" r="3" fill="#CA4245" />
          <path
            d="M11 19l3.5-5.5M21 19l-3.5-5.5"
            stroke="#CA4245"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'tanstack':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#FF4154" fillOpacity="0.14" />
          <circle cx="16" cy="16" r="9.5" fill="none" stroke="#FF4154" strokeWidth="2.4" />
          <path
            d="M12.5 15.5l2.5 2.5 5-5.5"
            fill="none"
            stroke="#EF4444"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="23.5" cy="9.5" r="2.5" fill="#F59E0B" />
        </svg>
      );

    case 'zustand':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="9.5" cy="10.5" r="3.5" fill="#78350F" />
          <circle cx="22.5" cy="10.5" r="3.5" fill="#78350F" />
          <circle cx="16" cy="17" r="9" fill="#92400E" />
          <ellipse cx="16" cy="19.8" rx="4.2" ry="3" fill="#FDE68A" />
          <circle cx="12.8" cy="15" r="1.2" fill="#FFFFFF" />
          <circle cx="19.2" cy="15" r="1.2" fill="#FFFFFF" />
          <circle cx="16" cy="18.6" r="1.2" fill="#451A03" />
        </svg>
      );

    case 'shadcn':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="currentColor" className="text-[var(--text-primary)]" />
          <path
            d="M21 15L15 21M22 9L9 22"
            stroke="currentColor"
            className="text-[var(--bg-canvas)]"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <polygon points="16,3 27.2,9.5 27.2,22.5 16,29 4.8,22.5 4.8,9.5" fill="#339933" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="monospace"
            fontSize="10.5"
            fontWeight="700"
          >
            JS
          </text>
        </svg>
      );

    case 'express':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="currentColor" className="text-[var(--text-primary)]" />
          <text
            x="16"
            y="20"
            textAnchor="middle"
            fill="currentColor"
            className="text-[var(--bg-canvas)]"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="12.5"
            fontWeight="700"
            letterSpacing="-0.5"
          >
            ex
          </text>
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#336791" fillOpacity="0.14" />
          <path
            d="M16 6.5c-5.2 0-9.5 1.8-9.5 4v11c0 2.2 4.3 4 9.5 4s9.5-1.8 9.5-4v-11c0-2.2-4.3-4-9.5-4z"
            fill="none"
            stroke="#336791"
            strokeWidth="2"
          />
          <ellipse cx="16" cy="10.5" rx="9.5" ry="3.5" fill="#336791" fillOpacity="0.22" stroke="#336791" strokeWidth="2" />
          <path d="M6.5 16c0 2 4.3 3.5 9.5 3.5s9.5-1.5 9.5-3.5" fill="none" stroke="#336791" strokeWidth="1.8" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="20"
            height="20"
            rx="4"
            transform="rotate(45 16 16)"
            fill="#F05032"
          />
          <circle cx="16" cy="11.2" r="1.8" fill="#FFFFFF" />
          <circle cx="16" cy="20.8" r="1.8" fill="#FFFFFF" />
          <circle cx="20.6" cy="16" r="1.8" fill="#FFFFFF" />
          <path d="M16 12.8v6.4M16 13l4 2.6" stroke="#FFFFFF" strokeWidth="1.7" />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M23.5 5.5L28 7.7v16.6l-4.5 2.2-11.4-8.4-5.4 4.1-2.2-1.1V10.9l2.2-1.1 5.4 4.1 11.4-8.4z" fill="#007ACC" />
          <path d="M23.5 10.6L16.3 16l7.2 5.4V10.6z" fill="#FFFFFF" fillOpacity="0.92" />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="8.5" y="6" width="3" height="8" rx="1" fill="#150458" className="dark:fill-[#818CF8]" />
          <rect x="8.5" y="16" width="3" height="10" rx="1" fill="#150458" className="dark:fill-[#818CF8]" />
          <rect x="14.5" y="11" width="3" height="4" rx="1" fill="#E70488" />
          <rect x="20.5" y="6" width="3" height="10" rx="1" fill="#150458" className="dark:fill-[#818CF8]" />
          <rect x="20.5" y="18" width="3" height="8" rx="1" fill="#FFCA00" />
        </svg>
      );

    case 'seaborn':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#4C72B0" fillOpacity="0.14" />
          <path
            d="M4 22c3.5-8 6.5-12 10-8s6.5 2 14-6v16H4v-2z"
            fill="#64B5CD"
            fillOpacity="0.55"
          />
          <path
            d="M4 24c4-5 7.5-9 11.5-4.5S22 18 28 11v13H4z"
            fill="#4C72B0"
            fillOpacity="0.88"
          />
          <path
            d="M4 21.5c3.5-7.5 6.5-11.5 10-7.5s6.5 2 14-6"
            fill="none"
            stroke="#2B4C7E"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'sklearn':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="13.5" cy="17.5" r="7.5" fill="#F89939" fillOpacity="0.88" />
          <circle cx="20" cy="13.5" r="5.5" fill="#3499CD" fillOpacity="0.88" />
        </svg>
      );

    case 'oracle':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="4" y="10" width="24" height="12" rx="6" fill="none" stroke="#C74634" strokeWidth="3.2" />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M12.5 27a3.5 3.5 0 003.5-3.5V20h-3.5a3.5 3.5 0 000 7z" fill="#0ACF83" />
          <path d="M9 16.5A3.5 3.5 0 0112.5 13H16v7h-3.5A3.5 3.5 0 019 16.5z" fill="#A259FF" />
          <path d="M9 9.5A3.5 3.5 0 0112.5 6H16v7h-3.5A3.5 3.5 0 019 9.5z" fill="#F24E1E" />
          <path d="M16 6h3.5a3.5 3.5 0 010 7H16V6z" fill="#FF7262" />
          <circle cx="19.5" cy="16.5" r="3.5" fill="#1ABCFE" />
        </svg>
      );

    case 'stitch':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="5" y="6" width="10" height="10" rx="2.5" fill="#4285F4" />
          <rect x="17" y="6" width="10" height="10" rx="2.5" fill="#EA4335" fillOpacity="0.9" />
          <rect x="5" y="18" width="10" height="8" rx="2.5" fill="#34A853" />
          <path
            d="M22 17.5l1.2 3.1 3.1 1.2-3.1 1.2-1.2 3.1-1.2-3.1-3.1-1.2 3.1-1.2 1.2-3.1z"
            fill="#FBBC05"
          />
        </svg>
      );

    case 'microsoft':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="5" y="5" width="10" height="10" rx="1.2" fill="#F25022" />
          <rect x="17" y="5" width="10" height="10" rx="1.2" fill="#7FBA00" />
          <rect x="5" y="17" width="10" height="10" rx="1.2" fill="#00A4EF" />
          <rect x="17" y="17" width="10" height="10" rx="1.2" fill="#FFB900" />
        </svg>
      );

    case 'excel':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#107C41" />
          <path
            d="M11 10.5L21 21.5M21 10.5L11 21.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'word':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#185ABD" />
          <path
            d="M9.5 11L12.5 21.5L16 13.5L19.5 21.5L22.5 11"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'powerpoint':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#C43E1C" />
          <path
            d="M12.5 21.5V10.5H17.2C19.6 10.5 21 11.9 21 14C21 16.1 19.6 17.5 17.2 17.5H12.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'access':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#A4373A" />
          <path
            d="M10.5 21.5L16 10.5L21.5 21.5M12.5 18H19.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'web':
      return <Globe className={`${className} text-[var(--accent)]`} aria-hidden="true" />;
    case 'systems':
      return <Layers className={`${className} text-[var(--accent)]`} aria-hidden="true" />;
    case 'datascience':
      return <BarChart3 className={`${className} text-[var(--teal)]`} aria-hidden="true" />;
    case 'networking':
      return <Network className={`${className} text-[var(--teal)]`} aria-hidden="true" />;
    case 'electronics':
      return <Cpu className={`${className} text-[var(--amber)]`} aria-hidden="true" />;
    case 'electricity':
      return <Zap className={`${className} text-[var(--amber)]`} aria-hidden="true" />;
    case 'ai':
      return <Bot className={`${className} text-[var(--accent)]`} aria-hidden="true" />;
    default:
      return <Sparkles className={`${className} text-[var(--accent)]`} aria-hidden="true" />;
  }
}
