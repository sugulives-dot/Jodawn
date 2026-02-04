import { cn } from "@/lib/utils"

export function JodawnLogo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="16 16 32 32"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      {...props}
    >
      {/* Intertwined rings symbol */}
      <g fill="none" stroke="white" strokeLinecap="round">
        {/* Male ring - drawn first to be behind */}
        <circle cx="35" cy="25" r="5" strokeWidth="1.8" />
        {/* Female ring */}
        <circle cx="29" cy="25" r="4.5" strokeWidth="1.5" />
      </g>

      {/* Realistic Diamond on female ring */}
      <g strokeWidth="0.1" stroke="#D1D5DB">
        <path d="M29,19.2 L28,20 L29,20 Z" fill="#FFFFFF" />
        <path d="M29,19.2 L30,20 L29,20 Z" fill="#F3F4F6" />
        <path d="M29,20.8 L28,20 L29,20 Z" fill="#E5E7EB" />
        <path d="M29,20.8 L30,20 L29,20 Z" fill="#D1D5DB" />
      </g>
      
      {/* Figures */}
      <g fill="white">
        {/* Female Figure (left, inverted triangle) */}
        <circle cx="26" cy="35" r="3" />
        <path d="M 23 38 L 29 38 L 26 45.2 Z" stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
        
        {/* Male Figure (right, normal triangle) */}
        <circle cx="38" cy="35" r="3" />
        <path d="M 35 45.2 L 41 45.2 L 38 38 Z" stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
