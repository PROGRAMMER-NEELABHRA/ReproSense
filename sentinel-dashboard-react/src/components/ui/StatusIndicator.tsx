interface StatusIndicatorProps {
  isActive: boolean;
  label: string;
}

export default function StatusIndicator({
  isActive,
  label,
}: StatusIndicatorProps) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-3 h-3 rounded-full ${
          isActive
            ? "bg-green-500 animate-pulse shadow-lg shadow-green-500/50"
            : "bg-red-600"
        }`}
      />
      <span className="text-xs font-bold text-green-400 tracking-wider uppercase">
        {label}
      </span>
    </div>
  );
}
