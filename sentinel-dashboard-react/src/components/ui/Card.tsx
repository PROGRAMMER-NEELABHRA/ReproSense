interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-black/40 rounded border border-green-900/40 p-2 hover:border-green-600/60 transition-colors ${className}`}
    >
      {children}
    </div>
  );
}
