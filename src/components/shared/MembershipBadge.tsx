'use client';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

const GoldCrown = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
        <linearGradient id="gold-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
        </defs>
        <path d="M5 20H19L21 9L16 12L12 6L8 12L3 9L5 20Z" fill="url(#gold-gradient)" stroke="#A16207" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="3.5" cy="7.5" r="1.5" fill="#34D399" stroke="#14532D" strokeWidth="1"/>
        <circle cx="12" cy="4.5" r="1.5" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1"/>
        <circle cx="20.5" cy="7.5" r="1.5" fill="#34D399" stroke="#14532D" strokeWidth="1"/>
        <circle cx="7.5" cy="11.5" r="1.5" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1"/>
        <circle cx="16.5" cy="11.5" r="1.5" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1"/>
    </svg>
);

const SilverCrown = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <defs>
        <linearGradient id="silver-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#F9FAFB" />
          <stop offset="100%" stopColor="#9CA3AF" />
        </linearGradient>
      </defs>
      <path d="M5 20H19L21 9L16 12L12 6L8 12L3 9L5 20Z" fill="url(#silver-gradient)" stroke="#4B5563" strokeWidth="1.5" strokeLinejoin="round"/>
      <circle cx="3.5" cy="7.5" r="1.5" fill="#34D399" stroke="#14532D" strokeWidth="1"/>
      <circle cx="12" cy="4.5" r="1.5" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1"/>
      <circle cx="20.5" cy="7.5" r="1.5" fill="#34D399" stroke="#14532D" strokeWidth="1"/>
      <circle cx="7.5" cy="11.5" r="1.5" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1"/>
      <circle cx="16.5" cy="11.5" r="1.5" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1"/>
  </svg>
);

const BronzeCrown = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="bronze-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#D2B48C" />
                <stop offset="100%" stopColor="#854D0E" />
            </linearGradient>
        </defs>
        <path d="M5 20H19L21 9L16 12L12 6L8 12L3 9L5 20Z" fill="url(#bronze-gradient)" stroke="#5C3D29" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="3.5" cy="7.5" r="1.5" fill="#34D399" stroke="#14532D" strokeWidth="1"/>
        <circle cx="12" cy="4.5" r="1.5" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1"/>
        <circle cx="20.5" cy="7.5" r="1.5" fill="#34D399" stroke="#14532D" strokeWidth="1"/>
        <circle cx="7.5" cy="11.5" r="1.5" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1"/>
        <circle cx="16.5" cy="11.5" r="1.5" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1"/>
    </svg>
);

interface MembershipBadgeProps {
  membershipStatus?: 'free' | 'free (trial period)' | 'bronze' | 'silver' | 'gold';
  className?: string;
}

export const MembershipBadge = ({ membershipStatus, className }: MembershipBadgeProps) => {
  if (!membershipStatus || membershipStatus === 'free' || membershipStatus === 'free (trial period)') {
    return null;
  }

  const badgeConfig = {
    bronze: {
      Icon: BronzeCrown,
      tooltip: 'Bronze Member',
    },
    silver: {
      Icon: SilverCrown,
      tooltip: 'Silver Member',
    },
    gold: {
      Icon: GoldCrown,
      tooltip: 'Gold Member',
    },
  }[membershipStatus];

  if (!badgeConfig) return null;

  const { Icon, tooltip } = badgeConfig;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className={cn('w-7 h-7', className)}>
            <Icon className="w-full h-full" />
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{tooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
