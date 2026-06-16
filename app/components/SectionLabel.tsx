export default function SectionLabel({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="text-orange-500 font-bold uppercase tracking-wider text-sm">
      {children}
    </div>
  );
}
