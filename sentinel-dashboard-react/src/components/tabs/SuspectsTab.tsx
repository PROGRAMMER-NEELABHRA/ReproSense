import { useEffect, useState } from "react";

interface SuspectsTabProps {
  api: any;
  onMessage: (message: string, type: "success" | "error") => void;
}

export default function SuspectsTab({ api, onMessage }: SuspectsTabProps) {
  const [showPanel, setShowPanel] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDesc, setImageDesc] = useState("");
  const [imageCamId, setImageCamId] = useState("");
  const [descText, setDescText] = useState("");
  const [descCamId, setDescCamId] = useState("");
  const [descMode, setDescMode] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.refreshSuspects();
  }, []);

  const handleImageSelect = (file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmitImage = async () => {
    if (!imageFile) {
      onMessage("Please select an image", "error");
      return;
    }
    setSubmitting(true);
    const res = await api.addSuspectImage(
      imageFile,
      imageCamId || undefined,
      imageDesc || undefined,
    );
    setSubmitting(false);
    if (res.ok) {
      onMessage("Suspect added successfully", "success");
      setImageFile(null);
      setImagePreview(null);
      setImageDesc("");
      setImageCamId("");
      setShowPanel(false);
    } else {
      onMessage(res.error || "Failed to add suspect", "error");
    }
  };

  const handleSubmitDesc = async () => {
    if (!descText.trim()) {
      onMessage("Please enter a description", "error");
      return;
    }
    setSubmitting(true);
    const res = await api.addSuspectDesc(descText, descCamId || undefined);
    setSubmitting(false);
    if (res.ok) {
      onMessage("Suspect added successfully", "success");
      setDescText("");
      setDescCamId("");
      setShowPanel(false);
    } else {
      onMessage(res.error || "Failed to add suspect", "error");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-cond text-2xl font-bold tracking-widest text-accent drop-shadow-lg">
          SUSPECTS REGISTRY
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => api.refreshSuspects()}
            className="btn-secondary"
          >
            ↺ REFRESH
          </button>
          <button onClick={() => setShowPanel(true)} className="btn-accent">
            + ADD SUSPECT
          </button>
        </div>
      </div>

      {showPanel && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end">
          <div className="w-full max-w-2xl bg-tactical-panel border-t border-border rounded-t-md">
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <span className="font-mono text-sm font-bold tracking-wider text-accent">
                ADD SUSPECT
              </span>
              <button
                onClick={() => setShowPanel(false)}
                className="text-text-secondary hover:text-text-primary"
              >
                ✕
              </button>
            </div>
            <div className="p-5 space-y-4 max-h-96 overflow-y-auto">
              <div className="flex gap-2 border-b border-border pb-3">
                <button
                  onClick={() => setDescMode(false)}
                  className={`px-3 py-1.5 font-mono text-xs tracking-wider ${
                    !descMode
                      ? "text-accent border-b-2 border-accent"
                      : "text-text-dim"
                  }`}
                >
                  FROM IMAGE
                </button>
                <button
                  onClick={() => setDescMode(true)}
                  className={`px-3 py-1.5 font-mono text-xs tracking-wider ${
                    descMode
                      ? "text-accent border-b-2 border-accent"
                      : "text-text-dim"
                  }`}
                >
                  FROM DESCRIPTION
                </button>
              </div>

              {!descMode ? (
                <div className="space-y-3">
                  <label className="block border-2 border-dashed border-accent p-8 rounded-md text-center cursor-pointer hover:border-accent transition-colors">
                    <div className="text-3xl mb-2">⊕</div>
                    <div className="font-mono text-xs text-text-dim tracking-wide">
                      DROP IMAGE HERE
                    </div>
                    <div className="font-mono text-xs text-text-dim mt-1">
                      or click to browse
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        e.target.files?.[0] &&
                        handleImageSelect(e.target.files[0])
                      }
                      className="hidden"
                    />
                  </label>
                  {imagePreview && (
                    <img
                      src={imagePreview}
                      alt="preview"
                      className="rounded max-h-40 w-auto mx-auto"
                    />
                  )}
                  <div>
                    <label className="block font-mono text-xs text-text-dim tracking-widest mb-1">
                      CAMERA ID (optional)
                    </label>
                    <input
                      type="text"
                      value={imageCamId}
                      onChange={(e) => setImageCamId(e.target.value)}
                      className="form-input w-full"
                      placeholder="e.g. cam_01"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-text-dim tracking-widest mb-1">
                      DESCRIPTION (optional)
                    </label>
                    <input
                      type="text"
                      value={imageDesc}
                      onChange={(e) => setImageDesc(e.target.value)}
                      className="form-input w-full"
                      placeholder="e.g. Red sedan, partial plate MH12"
                    />
                  </div>
                  <button
                    onClick={handleSubmitImage}
                    disabled={submitting || !imageFile}
                    className="btn-accent w-full"
                  >
                    {submitting ? "EMBEDDING…" : "SUBMIT & EMBED"}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="block font-mono text-xs text-text-dim tracking-widest mb-1">
                      VEHICLE DESCRIPTION *
                    </label>
                    <textarea
                      value={descText}
                      onChange={(e) => setDescText(e.target.value)}
                      rows={4}
                      className="form-textarea w-full"
                      placeholder="Describe the suspect vehicle in detail…"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-text-dim tracking-widest mb-1">
                      CAMERA ID (optional)
                    </label>
                    <input
                      type="text"
                      value={descCamId}
                      onChange={(e) => setDescCamId(e.target.value)}
                      className="form-input w-full"
                      placeholder="e.g. cam_01"
                    />
                  </div>
                  <button
                    onClick={handleSubmitDesc}
                    disabled={submitting || !descText.trim()}
                    className="btn-accent w-full"
                  >
                    {submitting ? "SUBMITTING…" : "SUBMIT"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {api.suspects.length === 0 ? (
        <div className="overflow-x-auto border border-border rounded-md bg-tactical-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>SUSPECT ID</th>
                <th>CAMERA</th>
                <th>CAR ID</th>
                <th>SOURCE</th>
                <th>TIMESTAMP</th>
                <th>DESCRIPTION</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colSpan={7}
                  className="text-center py-24 text-text-dim font-mono text-sm"
                >
                  No suspects in registry.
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
                <th>SUSPECT ID</th>
                <th>CAMERA</th>
                <th>CAR ID</th>
                <th>SOURCE</th>
                <th>TIMESTAMP</th>
                <th>DESCRIPTION</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {api.suspects.map((suspect: any) => (
                <tr key={suspect.id}>
                  <td className="font-mono text-accent">
                    {suspect.id.slice(0, 13)}…
                  </td>
                  <td className="font-mono text-text-secondary">
                    {suspect.camera_id || "—"}
                  </td>
                  <td className="font-mono">{suspect.car_id || "—"}</td>
                  <td>
                    <span className="inline-block px-2 py-1 rounded text-xs bg-tactical-hover border border-accent text-accent">
                      {suspect.source}
                    </span>
                  </td>
                  <td className="font-mono text-sm">
                    {new Date(suspect.timestamp * 1000).toLocaleString("en-GB")}
                  </td>
                  <td className="text-text-secondary">
                    {suspect.description || "—"}
                  </td>
                  <td>
                    <button
                      onClick={() => {
                        if (
                          confirm(`Remove suspect ${suspect.id.slice(0, 8)}…?`)
                        ) {
                          api.removeSuspect(suspect.id);
                        }
                      }}
                      className="btn-danger text-xs"
                    >
                      ✕
                    </button>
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
