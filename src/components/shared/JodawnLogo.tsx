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
      {/* Minimalist couple rings/infinity symbol */}
      <path 
        d="M27,25 C27,22 30,22 32,25 C34,28 37,28 37,25 C37,22 34,22 32,25 C30,28 27,28 27,25Z"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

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
