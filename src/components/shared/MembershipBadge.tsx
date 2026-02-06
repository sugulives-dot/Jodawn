'use client';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

const GoldCrown = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="50%" stopColor="#FEF9C3" />
        <stop offset="100%" stopColor="#FACC15" />
      </linearGradient>
    </defs>
    {/* Minimalist King Crown */}
    <path d="M4 19h16v-2H4v2z" fill="url(#gold-gradient)" stroke="#B45309" strokeWidth="1"/>
    <path d="M4 17 C 8 11, 16 11, 20 17" fill="none" stroke="url(#gold-gradient)" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 12V9" stroke="url(#gold-gradient)" strokeWidth="2" strokeLinecap="round" />
    <path d="M10.5 10.5H13.5" stroke="url(#gold-gradient)" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const SilverCrown = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <linearGradient id="silver-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E5E7EB" />
        <stop offset="50%" stopColor="#F9FAFB" />
        <stop offset="100%" stopColor="#D1D5DB" />
      </linearGradient>
    </defs>
    {/* Minimalist Duke Crown */}
    <path d="M4 19h16v-2H4v2z" fill="url(#silver-gradient)" stroke="#6B7280" strokeWidth="1"/>
    <path d="M5 17L7 12L9 17" fill="url(#silver-gradient)" stroke="#6B7280" strokeWidth="1" strokeLinejoin="round" />
    <path d="M11 17L13 12L15 17" fill="url(#silver-gradient)" stroke="#6B7280" strokeWidth="1" strokeLinejoin="round" />
    <path d="M17 17L19 12L21 17" fill="url(#silver-gradient)" stroke="#6B7280" strokeWidth="1" strokeLinejoin="round" />
  </svg>
);

const BronzeCrown = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <linearGradient id="bronze-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#A0522D" />
        <stop offset="50%" stopColor="#D2B48C" />
        <stop offset="100%" stopColor="#8E5B3D" />
      </linearGradient>
    </defs>
    {/* Minimalist Baron Crown */}
    <path d="M4 19h16v-2H4v2z" fill="url(#bronze-gradient)" stroke="#5C3D29" strokeWidth="1"/>
    <circle cx="7" cy="15" r="2" fill="url(#bronze-gradient)" stroke="#5C3D29" strokeWidth="1"/>
    <circle cx="12" cy="15" r="2" fill="url(#bronze-gradient)" stroke="#5C3D29" strokeWidth="1"/>
    <circle cx="17" cy="15" r="2" fill="url(#bronze-gradient)" stroke="#5C3D29" strokeWidth="1"/>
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
          <div className={cn('w-6 h-6', className)}>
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
