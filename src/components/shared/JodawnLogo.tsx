import { cn } from "@/lib/utils"

export function JodawnLogo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      {...props}
    >
      <path
        d="M12.0001 21.35L10.5501 19.9936C5.40008 15.362 2.00008 12.2757 2.00008 8.50002C2.00008 5.41968 4.42008 3.00002 7.50008 3.00002C9.24008 3.00002 10.9101 3.81223 12.0001 5.09093C13.0901 3.81223 14.7601 3.00002 16.5001 3.00002C19.5801 3.00002 22.0001 5.41968 22.0001 8.50002C22.0001 12.2757 18.6001 15.362 13.4501 19.9936L12.0001 21.35Z"
        fill="#EF4444"
      />
      <g fill="white">
        {/* Female icon */}
        <circle cx="8.5" cy="10" r="1.5" />
        <path d="M7 16L8.5 12L10 16" stroke="white" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" fill="none" />
        {/* Male icon */}
        <circle cx="15.5" cy="10" r="1.5" />
        <rect x="14.5" y="12" width="2" height="4" rx="1" />
      </g>
    </svg>
  );
}
