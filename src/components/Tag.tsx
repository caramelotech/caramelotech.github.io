interface TagProps {
  children: React.ReactNode;
}

const Tag = ({ children }: TagProps) => (
  <span className="inline-flex items-center px-2 py-1 rounded-sm border border-current font-mono text-xs font-medium text-secondary">
    {children}
  </span>
);

export default Tag;
