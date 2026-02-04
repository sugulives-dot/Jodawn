import { cn } from "@/lib/utils"

export function JodawnLogo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      {...props}
    >
      {/* Background color */}
      <circle cx="32" cy="32" r="32" fill="#EF4444" />
      
      {/* Haadi pattern border */}
      <circle cx="32" cy="32" r="29" fill="none" stroke="black" strokeWidth="4" />
      <circle cx="32" cy="32" r="26" fill="none" stroke="white" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="black" strokeWidth="1" />

      {/* Alam - stylized star */}
      <path
        d="M32,16 L34,22 L40,24 L34,26 L32,32 L30,26 L24,24 L30,22 Z"
        fill="white"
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
