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
        {/* Female ring */}
        <circle cx="29" cy="25" r="4.5" strokeWidth="1.5" />
        {/* Male ring */}
        <circle cx="35" cy="25" r="5" strokeWidth="1.8" />
      </g>

      {/* Figures */}
      <g fill="white">
        {/* Female Figure (left, inverted triangle) */}
        <circle cx="26" cy="35" r="3" />
        <path d="M 23 38 L 29 38 L 26 43.2 Z" />
        
        {/* Male Figure (right, normal triangle) */}
        <circle cx="38" cy="35" r="3" />
        <path d="M 35 43.2 L 41 43.2 L 38 38 Z" />
      </g>
    </svg>
  );
}
