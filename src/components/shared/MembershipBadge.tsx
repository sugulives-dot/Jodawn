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
    <path d="M3 18h18v2H3z" fill="url(#gold-gradient)" stroke="#B45309" strokeWidth="1"/>
    <path d="M3 18l3-10 3 10 3-10 3 10 3-10 3 10H3z" fill="url(#gold-gradient)" stroke="#B45309" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M3 8c6-6 12-6 18 0" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round"/>
    <path d="M9 8c2-4 4-4 6 0" fill="none" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="12" cy="18.5" r="1.5" fill="#E11D48" stroke="#F8FAFC" strokeWidth="0.5"/>
    <circle cx="6" cy="18.5" r="1.5" fill="#2563EB" stroke="#F8FAFC" strokeWidth="0.5"/>
    <circle cx="18" cy="18.5" r="1.5" fill="#16A34A" stroke="#F8FAFC" strokeWidth="0.5"/>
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
    <path d="M4 18h16v2H4z" fill="url(#silver-gradient)" stroke="#6B7280" strokeWidth="1"/>
    <path d="M5 18c-1-2.5 0-5 2-6 1 1 1 3 0 4l-2 2z" fill="url(#silver-gradient)" stroke="#6B7280" strokeWidth="1" strokeLinejoin="round"/>
    <path d="M12 18c-1-2.5 0-5 2-6 1 1 1 3 0 4l-2 2z" fill="url(#silver-gradient)" stroke="#6B7280" strokeWidth="1" strokeLinejoin="round"/>
    <path d="M19 18c-1-2.5 0-5 2-6 1 1 1 3 0 4l-2 2z" transform="scale(-1, 1) translate(-24, 0)" fill="url(#silver-gradient)" stroke="#6B7280" strokeWidth="1" strokeLinejoin="round"/>
    <path d="M9 18l-1-4" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M15 18l1-4" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="8" cy="14" r="1" fill="#F9FAFB" stroke="#6B7280" strokeWidth="0.5"/>
    <circle cx="16" cy="14" r="1" fill="#F9FAFB" stroke="#6B7280" strokeWidth="0.5"/>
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
    <path d="M4 18h16v2H4z" fill="url(#bronze-gradient)" stroke="#5C3D29" strokeWidth="1"/>
    <circle cx="5" cy="16" r="2" fill="url(#bronze-gradient)" stroke="#5C3D29" strokeWidth="1"/>
    <circle cx="12" cy="16" r="2" fill="url(#bronze-gradient)" stroke="#5C3D29" strokeWidth="1"/>
    <circle cx="19" cy="16" r="2" fill="url(#bronze-gradient)" stroke="#5C3D29" strokeWidth="1"/>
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
