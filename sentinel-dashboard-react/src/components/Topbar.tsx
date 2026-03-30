import { useState, useEffect } from "react";

interface ApiHook {
  connected: boolean;
  cameras: any[];
  suspects: any[];
  occurrences: any[];
  setBaseUrl: (url: string) => void;
  refreshHealth: () => Promise<void>;
  refreshAll: () => Promise<void>;
}

interface TopbarProps {
  api: ApiHook;
  onConnect: (message: string, type: "success" | "error") => void;
}

const DEFAULT_SERVER_URL = "http://localhost:8000";

export default function Topbar({ api: apiHook, onConnect }: TopbarProps) {
  const [serverUrl, setServerUrl] = useState(DEFAULT_SERVER_URL);
  const [clock, setClock] = useState("00:00:00");
  const [connecting, setConnecting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setClock(now.toLocaleTimeString("en-GB", { hour12: false }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleConnect = async () => {
    if (!serverUrl.trim()) {
      onConnect("Please enter a server URL", "error");
      return;
    }

    setConnecting(true);
    apiHook.setBaseUrl(serverUrl);
    await apiHook.refreshHealth();

    if (apiHook.connected) {
      onConnect("Connected to server", "success");
      await apiHook.refreshAll();
    } else {
      onConnect("Failed to connect", "error");
    }
    setConnecting(false);
  };

  return (
    <header className="sticky top-0 z-100 h-topbar bg-tactical-panel border-b border-accent/20 flex items-center px-5 gap-6 shadow-[0_0_15px_rgba(61,220,110,0.1)]">
      {/* Left: Logo */}
      <div className="flex flex-col gap-1 flex-shrink-0 group">
        <div
          className="font-mono text-2xl font-bold tracking-wider text-accent transition-all duration-300 group-hover:text-accent group-hover:drop-shadow-lg"
          style={{
            textShadow:
              "0 0 16px rgba(61, 220, 110, 0.5), 0 0 32px rgba(61, 220, 110, 0.25)",
          }}
        >
          <span className="text-accent-dim">[</span>
          <span>SENTINEL</span>
          <span className="text-accent-dim">]</span>
        </div>
        <div className="font-mono text-xs text-text-dim tracking-widest group-hover:text-text-secondary/80 transition-colors duration-300">
          AI SURVEILLANCE CONSOLE v1.0
        </div>
      </div>

      {/* Center: Server input */}
      <div className="flex-1 flex justify-center">
        <div className="flex items-center gap-2">
          <label className="font-mono text-xs text-text-dim tracking-widest">
            SERVER
          </label>
          <input
            type="text"
            value={serverUrl}
            onChange={(e) => setServerUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleConnect()}
            className="form-input w-64"
            placeholder="http://localhost:8000"
          />
          <button
            onClick={handleConnect}
            disabled={connecting}
            className="btn-connect"
          >
            {connecting ? "◐" : "CONNECT"}
          </button>
        </div>
      </div>

      {/* Right: Status indicators */}
      <div className="flex items-center gap-3.5 flex-shrink-0">
        <div className="flex items-center gap-1.5 group">
          <div
            className={`status-dot transition-all duration-300 ${
              connecting ? "connecting" : apiHook.connected ? "online" : ""
            }`}
          />
          <span className="font-mono text-xs text-text-secondary group-hover:text-accent tracking-widest transition-colors duration-300">
            {connecting
              ? "CONNECTING"
              : apiHook.connected
                ? "ONLINE"
                : "OFFLINE"}
          </span>
        </div>

        <div className="flex items-center justify-center flex-col gap-px border border-accent/30 bg-tactical-card rounded px-2.5 py-1 hover:border-accent hover:shadow-[0_0_15px_rgba(61,220,110,0.4)] transition-all duration-300 group cursor-pointer">
          <span
            className="font-mono text-base text-accent group-hover:drop-shadow-lg"
            style={{ textShadow: "0 0 8px rgba(61, 220, 110, 0.4)" }}
          >
            {apiHook.cameras.length}
          </span>
          <span className="font-mono text-xs text-text-dim tracking-tight group-hover:text-accent transition-colors duration-300">
            CAMS
          </span>
        </div>

        <div className="flex items-center justify-center flex-col gap-px border border-accent/30 bg-tactical-card rounded px-2.5 py-1 hover:border-accent hover:shadow-[0_0_15px_rgba(61,220,110,0.4)] transition-all duration-300 group cursor-pointer">
          <span
            className="font-mono text-base text-accent group-hover:drop-shadow-lg"
            style={{ textShadow: "0 0 8px rgba(61, 220, 110, 0.4)" }}
          >
            {apiHook.suspects.length}
          </span>
          <span className="font-mono text-xs text-text-dim tracking-tight group-hover:text-accent transition-colors duration-300">
            SUSPECTS
          </span>
        </div>

        <div className="flex items-center justify-center flex-col gap-px border border-accent/30 bg-tactical-card rounded px-2.5 py-1 hover:border-accent hover:shadow-[0_0_15px_rgba(61,220,110,0.4)] transition-all duration-300 group cursor-pointer">
          <span
            className="font-mono text-base text-accent group-hover:drop-shadow-lg"
            style={{ textShadow: "0 0 8px rgba(61, 220, 110, 0.4)" }}
          >
            {apiHook.occurrences.length}
          </span>
          <span className="font-mono text-xs text-text-dim tracking-tight group-hover:text-accent transition-colors duration-300">
            HITS
          </span>
        </div>

        <div className="font-mono text-lg text-text-mono tracking-wider hover:text-accent transition-colors duration-300 hover:drop-shadow-[0_0_10px_rgba(61,220,110,0.5)]">
          {clock}
        </div>
      </div>
    </header>
  );
}
