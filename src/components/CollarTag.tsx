import { cn } from "@/lib/utils";

interface CollarTagProps {
  children: React.ReactNode;
  className?: string;
}

/** Dog collar tag: the visual signature of the site. */
const CollarTag = ({ children, className }: CollarTagProps) => (
  <span
    className={cn(
      "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-l-lg rounded-r-sm border border-secondary py-0.5 pl-1.5 pr-2 font-mono text-xs font-medium text-secondary",
      className,
    )}
  >
    {children}
  </span>
);

export default CollarTag;
