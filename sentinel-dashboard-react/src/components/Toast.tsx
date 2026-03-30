import { useEffect, useState } from "react";

interface ToastProps {
  message: string;
  type: "success" | "error" | "info";
}

export default function Toast({ message, type }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const colors = {
    success:
      "border-l-accent bg-green-950/30 shadow-[0_0_20px_rgba(61,220,110,0.3)]",
    error:
      "border-l-danger bg-red-950/30 shadow-[0_0_20px_rgba(224,82,82,0.3)]",
    info: "border-l-warn bg-yellow-950/30 shadow-[0_0_20px_rgba(212,160,23,0.3)]",
  };

  const icons = {
    success: "✓",
    error: "✕",
    info: "ℹ",
  };

  return (
    <div
      className={`border-l-4 ${colors[type]} bg-tactical-card px-4 py-3 rounded text-sm font-mono text-text-primary animate-slide-in-right backdrop-blur-sm`}
      style={{
        animation: "slide-in-right 0.4s ease-out",
        borderLeft:
          type === "success"
            ? "4px solid #3ddc6e"
            : type === "error"
              ? "4px solid #e05252"
              : "4px solid #d4a017",
      }}
    >
      <div className="flex items-center gap-2">
        <span className="text-lg">{icons[type]}</span>
        <span>{message}</span>
      </div>
    </div>
  );
}
