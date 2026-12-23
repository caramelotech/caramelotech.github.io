import { cn } from "@/lib/utils";

interface PlaquinhaProps {
  children: React.ReactNode;
  className?: string;
}

/** Plaquinha de coleira: a assinatura visual do site. */
const Plaquinha = ({ children, className }: PlaquinhaProps) => (
  <span
    className={cn(
      "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-l-lg rounded-r-sm border border-secondary py-0.5 pl-1.5 pr-2 font-mono text-xs font-medium text-secondary",
      className,
    )}
  >
    {children}
  </span>
);

export default Plaquinha;
