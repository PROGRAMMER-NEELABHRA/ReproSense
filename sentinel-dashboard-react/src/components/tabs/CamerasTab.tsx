import { useEffect } from "react";

interface CamerasTabProps {
  api: any;
  onMessage: (message: string, type: "success" | "error") => void;
}

export default function CamerasTab({ api }: CamerasTabProps) {
  useEffect(() => {
    api.refreshCameras();
  }, []);

  if (api.cameras.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3.5 py-24 text-text-dim">
        <div className="text-5xl opacity-40">⬡</div>
        <div className="font-mono text-center text-sm leading-relaxed tracking-wide">
          No cameras registered.
          <br />
          Connect to the server to begin.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2
          className="font-cond text-2xl font-bold tracking-widest text-accent"
          style={{ textShadow: "0 0 10px rgba(61, 220, 110, 0.4)" }}
        >
          CAMERA NETWORK
        </h2>
        <button onClick={() => api.refreshCameras()} className="btn-secondary">
          ↺ REFRESH
        </button>
      </div>

      <div className="grid grid-cols-auto-fit gap-4">
        {api.cameras.map((cam: any, idx: number) => (
          <div
            key={cam.id}
            className="bg-tactical-card border border-border rounded-md transition-all duration-300 cursor-pointer group hover:border-accent hover:shadow-[0_0_15px_rgba(61,220,110,0.3)] hover:-translate-y-0.5"
            style={{
              animation: `bounce-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${idx * 0.08}s forwards`,
            }}
          >
            <div className="aspect-square bg-black flex items-center justify-center overflow-hidden relative">
              <div className="font-mono text-xs text-text-dim tracking-widest absolute">
                NO FEED
              </div>
              <div className="absolute top-1.5 right-1.5 bg-black/70 border border-accent/40 px-1.5 py-0.5 rounded text-xs text-accent transition-all duration-300 group-hover:border-accent group-hover:shadow-[0_0_8px_rgba(61,220,110,0.4)]">
                {cam.id}
              </div>
            </div>
            <div className="p-3">
              <div
                className="font-mono text-sm text-accent tracking-wider mb-1.5 transition-all duration-300"
                style={{ textShadow: "0 0 8px rgba(61, 220, 110, 0.3)" }}
              >
                {cam.id}
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex gap-1.5 transition-colors duration-300 group-hover:text-text-primary">
                  <span className="font-mono text-text-dim w-14">LOCATION</span>
                  <span className="text-text-secondary">
                    {cam.metadata?.location_name || "—"}
                  </span>
                </div>
                <div className="flex gap-1.5 transition-colors duration-300 group-hover:text-text-primary">
                  <span className="font-mono text-text-dim w-14">LAT</span>
                  <span className="font-mono text-text-secondary">
                    {cam.metadata?.latitude?.toFixed(5) || "—"}
                  </span>
                </div>
                <div className="flex gap-1.5 transition-colors duration-300 group-hover:text-text-primary">
                  <span className="font-mono text-text-dim w-14">LON</span>
                  <span className="font-mono text-text-secondary">
                    {cam.metadata?.longitude?.toFixed(5) || "—"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
