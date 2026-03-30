interface TabNavProps {
  activeTab:
    | "cameras"
    | "suspects"
    | "occurrences"
    | "health"
    | "detection-map";
  onTabChange: (
    tab: "cameras" | "suspects" | "occurrences" | "health" | "detection-map",
  ) => void;
}

export default function TabNav({ activeTab, onTabChange }: TabNavProps) {
  const tabs = [
    { id: "cameras", label: "CAMERAS", icon: "⬡" },
    { id: "suspects", label: "SUSPECTS", icon: "◈" },
    { id: "occurrences", label: "OCCURRENCES", icon: "◉" },
    { id: "detection-map", label: "DETECTION MAP", icon: "⊜" },
    { id: "health", label: "SYSTEM", icon: "⬘" },
  ] as const;

  return (
    <nav className="flex h-nav bg-tactical-panel border-b border-border px-5 gap-0.5">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center gap-1.5 px-4 h-full text-xs font-semibold tracking-wider transition-all border-b-2 ${
            activeTab === tab.id
              ? "text-accent border-b-accent"
              : "text-text-dim border-b-transparent hover:text-text-secondary"
          }`}
        >
          <span className="text-sm">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
