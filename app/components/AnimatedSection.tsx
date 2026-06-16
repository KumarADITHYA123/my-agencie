export default function AnimatedSection({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div className="animate-fade-up" style={style}>
      {children}
    </div>
  );
}
