import { useEffect, useState } from "react";

interface HealthTabProps {
  api: any;
  onMessage: (message: string, type: "success" | "error") => void;
}

export default function HealthTab({ api, onMessage }: HealthTabProps) {
  const [etMethod, setEtMethod] = useState("GET");
  const [etPath, setEtPath] = useState("/health");
  const [etBody, setEtBody] = useState("");
  const [etResponse, setEtResponse] = useState<any>(null);
  const [etStatus, setEtStatus] = useState<number | null>(null);
  const [etLoading, setEtLoading] = useState(false);

  useEffect(() => {
    api.refreshHealth();
  }, []);

  const handleTestEndpoint = async () => {
    setEtLoading(true);
    let body = null;
    if (etBody.trim()) {
      try {
        body = JSON.parse(etBody);
      } catch {
        onMessage("Invalid JSON in request body", "error");
        setEtLoading(false);
        return;
      }
    }

    const res = await api.api.testEndpoint(etMethod, etPath || "/health", body);
    setEtStatus(res.status);
    setEtResponse(res.ok ? res.data : res.error);
    setEtLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-cond text-2xl font-bold tracking-widest text-accent drop-shadow-lg">
          SYSTEM DIAGNOSTICS
        </h2>
        <button onClick={() => api.refreshHealth()} className="btn-secondary">
          ↺ REFRESH
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Server Status Card */}
        <div className="lg:col-span-2 bg-tactical-card border border-border rounded-md p-4">
          <h3 className="font-mono text-sm font-bold text-accent tracking-wider mb-4">
            SERVER STATUS
          </h3>
          {api.health ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-lg text-accent">
                  {api.health.status?.toUpperCase() || "—"}
                </span>
                <span className="font-mono text-xs text-text-dim">STATUS</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-lg text-accent">
                  {api.health.cameras_registered ?? "—"}
                </span>
                <span className="font-mono text-xs text-text-dim">CAMERAS</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-lg text-accent">
                  {api.health.suspects_count ?? "—"}
                </span>
                <span className="font-mono text-xs text-text-dim">
                  SUSPECTS
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-lg text-accent">
                  {api.health.occurrences_count ?? "—"}
                </span>
                <span className="font-mono text-xs text-text-dim">
                  OCCURRENCES
                </span>
              </div>
            </div>
          ) : (
            <div className="font-mono text-sm text-text-dim">
              No health data available
            </div>
          )}
        </div>

        {/* Queue Bars */}
        <div className="bg-tactical-card border border-border rounded-md p-4">
          <h3 className="font-mono text-sm font-bold text-accent tracking-wider mb-4">
            FRAME QUEUE DEPTHS
          </h3>
          {api.health?.queues && Object.keys(api.health.queues).length > 0 ? (
            <div className="space-y-3">
              {Object.entries(api.health.queues).map(
                ([key, value]: [string, any]) => {
                  const maxQueue = Math.max(
                    1,
                    ...(Object.values(api.health.queues || {}) as number[]),
                  );
                  return (
                    <div key={key} className="flex items-center gap-2">
                      <span className="font-mono text-xs text-text-secondary truncate w-20">
                        {key}
                      </span>
                      <div className="flex-1 h-1 bg-border rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent transition-all"
                          style={{ width: `${(value / maxQueue) * 100}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs text-accent min-w-8 text-right">
                        {value}
                      </span>
                    </div>
                  );
                },
              )}
            </div>
          ) : (
            <div className="font-mono text-sm text-text-dim">No queue data</div>
          )}
        </div>

        {/* Raw JSON */}
        <div className="bg-tactical-card border border-border rounded-md p-4">
          <h3 className="font-mono text-sm font-bold text-accent tracking-wider mb-4">
            RAW HEALTH RESPONSE
          </h3>
          <pre className="bg-tactical-panel text-text-mono font-mono text-xs p-3 rounded overflow-auto max-h-64">
            {api.health ? JSON.stringify(api.health, null, 2) : "—"}
          </pre>
        </div>

        {/* Endpoint Tester */}
        <div className="lg:col-span-2 bg-tactical-card border border-border rounded-md p-4">
          <h3 className="font-mono text-sm font-bold text-accent tracking-wider mb-4">
            ENDPOINT TESTER
          </h3>
          <div className="space-y-3">
            <div className="flex gap-2 items-center flex-wrap">
              <select
                value={etMethod}
                onChange={(e) => setEtMethod(e.target.value)}
                className="form-select"
              >
                <option>GET</option>
                <option>POST</option>
                <option>DELETE</option>
              </select>
              <input
                type="text"
                value={etPath}
                onChange={(e) => setEtPath(e.target.value)}
                className="form-input flex-1 min-w-48"
                placeholder="/health"
              />
              <button
                onClick={handleTestEndpoint}
                disabled={etLoading}
                className="btn-accent"
              >
                {etLoading ? "…" : "SEND"}
              </button>
            </div>
            <div>
              <label className="block font-mono text-xs text-text-dim tracking-widest mb-1">
                BODY (JSON, optional)
              </label>
              <textarea
                value={etBody}
                onChange={(e) => setEtBody(e.target.value)}
                rows={3}
                className="form-textarea w-full"
                placeholder='{"key": "value"}'
              />
            </div>
            <div className="bg-tactical-panel border border-border rounded p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-accent">RESPONSE</span>
                {etStatus && (
                  <span
                    className={`font-mono text-xs px-2 py-1 rounded ${
                      etStatus < 400
                        ? "text-accent border border-accent"
                        : "text-danger border border-danger-dim"
                    }`}
                  >
                    {etStatus}
                  </span>
                )}
              </div>
              <pre className="font-mono text-xs text-text-mono max-h-48 overflow-auto">
                {etResponse
                  ? JSON.stringify(etResponse, null, 2)
                  : "Send a request to see the response."}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
