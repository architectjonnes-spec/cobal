import { cn } from "@/lib/utils";

export function CobaltLogo({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Cobalt Logo"
      className={cn("h-8 w-auto text-primary", className)}
      viewBox="0 0 115 50"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      <title>Cobalt</title>
      <text
        x="0"
        y="40"
        fontFamily="var(--font-headline), sans-serif"
        fontSize="40"
        fontWeight="bold"
        className="fill-current"
      >
        COBALT
      </text>
    </svg>
  );
}
