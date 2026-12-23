interface TagProps {
  children: React.ReactNode;
}

const Tag = ({ children }: TagProps) => (
  <span className="inline-flex items-center px-2 py-1 rounded-sm bg-muted text-xs font-medium text-foreground">
    {children}
  </span>
);

export default Tag;
