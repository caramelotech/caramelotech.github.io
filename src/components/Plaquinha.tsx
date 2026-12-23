import { cn } from "@/lib/utils";

interface PlaquinhaProps {
  children: React.ReactNode;
  className?: string;
}

/** Plaquinha de coleira: a assinatura visual do site. */
const Plaquinha = ({ children, className }: PlaquinhaProps) => (
  <span
    className={cn(
      "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-l-lg rounded-r-sm border border-caramelo py-0.5 pl-1.5 pr-2 text-xs font-medium text-caramelo",
      className,
    )}
  >
    <span aria-hidden="true" className="h-2 w-2 rounded-full border border-caramelo" />
    {children}
  </span>
);

export default Plaquinha;
