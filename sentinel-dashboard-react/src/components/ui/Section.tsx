interface SectionProps {
  title: string;
  icon?: string;
  color?: "green" | "red" | "orange";
  children: React.ReactNode;
}

export default function Section({
  title,
  icon,
  color = "green",
  children,
}: SectionProps) {
  const colorClasses = {
    green:
      "text-green-400 border-green-500 shadow-[0_0_15px_rgba(61,220,110,0.2)]",
    red: "text-red-400 border-red-500 shadow-[0_0_15px_rgba(224,82,82,0.2)]",
    orange: "text-orange-400 border-orange-500",
  };

  return (
    <div className="space-y-2">
      <h3
        className={`text-xs font-bold tracking-widest uppercase border-l-2 pl-2 ${colorClasses[color]}`}
      >
        {icon && <span className="mr-1">{icon}</span>}
        {title}
      </h3>
      {children}
    </div>
  );
}
