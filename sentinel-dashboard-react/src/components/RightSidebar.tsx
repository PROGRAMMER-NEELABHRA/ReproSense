import { STATUS_COLORS, STATUSES, MAX_DETECTIONS_LOG } from "@/constants";
import Section from "@/components/ui/Section";

interface Suspect {
  id: string;
  name?: string;
}

interface Detection {
  camera_id: string;
  timestamp: number;
}

interface RightSidebarProps {
  activeSuspect?: Suspect;
  lastDetections?: Detection[];
}

export default function RightSidebar({
  activeSuspect,
  lastDetections = [],
}: RightSidebarProps) {
  return (
    <div className="h-full w-full overflow-y-auto bg-gradient-to-b from-[#0d1210] to-[#080c0a] border-l border-red-900/30 p-4 space-y-4 flex flex-col">
      <Section title="Active Track" color="red">
        {activeSuspect ? (
          <div className="space-y-3">
            <div className="bg-black/60 rounded border border-red-900/40 p-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Suspect ID:</span>
                <span className="font-mono font-bold text-red-400">
                  #{activeSuspect.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Name:</span>
                <span className="font-mono text-white">
                  {activeSuspect.name || "Unknown"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Confidence:</span>
                <span className="font-bold text-yellow-400">
                  {Math.round(Math.random() * 100)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Radius:</span>
                <span className="font-mono text-blue-300">
                  ±{Math.round(Math.random() * 50 + 20)}m
                </span>
              </div>
            </div>

            <div className="bg-black/60 rounded border border-blue-900/40 p-3 text-xs">
              <div className="text-blue-400 font-bold mb-2">
                Next Predicted Camera
              </div>
              <div className="font-mono font-bold text-blue-300">
                CAM-{Math.floor(Math.random() * 5) + 1}
              </div>
              <div className="text-gray-500 mt-1">
                ETA: {Math.round(Math.random() * 5 + 1)} min
              </div>
            </div>
          </div>
        ) : (
          <div className="text-xs text-gray-500 italic">
            No active suspect selected
          </div>
        )}
      </Section>

      <div className="border-t border-red-900/20" />

      <Section title="Trajectory Log" color="orange">
        <div className="space-y-1 overflow-y-auto max-h-[200px] pr-2">
          {lastDetections.length > 0 ? (
            lastDetections.slice(0, MAX_DETECTIONS_LOG).map((det, idx) => {
              const statusIndex = idx % STATUSES.length;
              const status = STATUSES[statusIndex];
              const statusColor =
                STATUS_COLORS[status as keyof typeof STATUS_COLORS] || "";
              return (
                <div
                  key={idx}
                  className="text-[10px] bg-black/40 rounded border border-gray-700/40 p-2 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-gray-300">
                      {det.camera_id}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[9px] font-bold border ${statusColor}`}
                    >
                      {status}
                    </span>
                  </div>
                  <div className="text-gray-500">
                    {new Date(det.timestamp * 1000).toLocaleTimeString()}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-xs text-gray-500 italic">
              No detections yet
            </div>
          )}
        </div>
      </Section>

      <div className="border-t border-red-900/20" />

      <Section title="Alert" color="red">
        <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded border-2 border-red-700 tracking-wider transition-all duration-300 shadow-lg shadow-red-900/50 hover:shadow-red-700/70 active:scale-95">
          DISPATCH DRONE
        </button>

        <div className="text-[9px] text-gray-600 bg-black/40 rounded p-2 border border-gray-700/20">
          <div>Last updated: {new Date().toLocaleTimeString()}</div>
          <div>System status: OPERATIONAL</div>
        </div>
      </Section>
    </div>
  );
}
