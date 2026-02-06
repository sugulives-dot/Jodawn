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
    <path
      d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z"
      fill="url(#gold-gradient)"
      stroke="#B45309"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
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
    <path
      d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z"
      fill="url(#silver-gradient)"
      stroke="#6B7280"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BronzeCrown = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <linearGradient id="bronze-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="50%" stopColor="#FEF3C7" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    <path
      d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z"
      fill="url(#bronze-gradient)"
      stroke="#92400E"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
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
          <div className={cn('w-5 h-5', className)}>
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
