import { useEffect, useState } from "react";

interface OccurrencesTabProps {
  api: any;
  onMessage: (message: string, type: "success" | "error") => void;
}

export default function OccurrencesTab({
  api,
  onMessage,
}: OccurrencesTabProps) {
  const [filterType, setFilterType] = useState("all");
  const [filterValue, setFilterValue] = useState("");
  const [filtered, setFiltered] = useState<any[]>([]);

  useEffect(() => {
    api.refreshOccurrences();
  }, []);

  useEffect(() => {
    setFiltered(api.occurrences);
  }, [api.occurrences]);

  const handleApplyFilter = async () => {
    if (filterType === "all" || !filterValue.trim()) {
      setFiltered(api.occurrences);
      return;
    }

    if (filterType === "suspect") {
      const res = await api.api.getOccurrencesBySuspect(filterValue);
      if (res.ok) {
        setFiltered(res.data || []);
      } else {
        onMessage("Failed to filter by suspect", "error");
      }
    } else if (filterType === "camera") {
      const res = await api.api.getOccurrencesByCamera(filterValue);
      if (res.ok) {
        setFiltered(res.data || []);
      } else {
        onMessage("Failed to filter by camera", "error");
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="font-cond text-2xl font-bold tracking-widest text-accent drop-shadow-lg">
          OCCURRENCE LOG
        </h2>
        <div className="flex gap-2 flex-wrap items-center">
          <label className="font-mono text-xs text-text-dim tracking-widest">
            FILTER BY
          </label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="form-select"
          >
            <option value="all">ALL</option>
            <option value="suspect">SUSPECT ID</option>
            <option value="camera">CAMERA ID</option>
          </select>
          <input
            type="text"
            value={filterValue}
            onChange={(e) => setFilterValue(e.target.value)}
            className="form-input"
            placeholder="ID value…"
          />
          <button onClick={handleApplyFilter} className="btn-secondary">
            APPLY
          </button>
          <button
            onClick={() => {
              setFilterType("all");
              setFilterValue("");
              setFiltered(api.occurrences);
            }}
            className="btn-ghost"
          >
            CLEAR
          </button>
          <button
            onClick={() => api.refreshOccurrences()}
            className="btn-secondary"
          >
            ↺ REFRESH
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="overflow-x-auto border border-border rounded-md bg-tactical-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>OCCURRENCE ID</th>
                <th>SUSPECT ID</th>
                <th>CAMERA</th>
                <th>CAR ID</th>
                <th>SIMILARITY</th>
                <th>TIMESTAMP</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-24 text-text-dim font-mono text-sm"
                >
                  No occurrences recorded yet.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto border border-border rounded-md bg-tactical-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>OCCURRENCE ID</th>
                <th>SUSPECT ID</th>
                <th>CAMERA</th>
                <th>CAR ID</th>
                <th>SIMILARITY</th>
                <th>TIMESTAMP</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((occ: any) => (
                <tr key={occ.id}>
                  <td className="font-mono text-accent">
                    {occ.id.slice(0, 13)}…
                  </td>
                  <td className="font-mono text-accent">
                    {occ.suspect_id.slice(0, 13)}…
                  </td>
                  <td className="font-mono">{occ.camera_id}</td>
                  <td className="font-mono">{occ.car_id || "—"}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-border rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            occ.similarity > 0.8
                              ? "bg-accent"
                              : occ.similarity > 0.5
                                ? "bg-warn"
                                : "bg-danger"
                          }`}
                          style={{ width: `${occ.similarity * 100}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs min-w-8 text-right">
                        {(occ.similarity * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td className="font-mono text-sm">
                    {new Date(occ.timestamp * 1000).toLocaleString("en-GB")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
