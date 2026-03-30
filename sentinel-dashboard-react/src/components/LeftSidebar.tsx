import { MAX_ACTIVE_SUSPECTS, MAX_CAMERAS_DISPLAY } from "@/constants";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import StatusIndicator from "@/components/ui/StatusIndicator";
import { Camera, Suspect } from "@/types";

interface LeftSidebarProps {
  cameras: Camera[];
  suspects: Suspect[];
  isConnected: boolean;
}

export default function LeftSidebar({
  cameras,
  suspects,
  isConnected,
}: LeftSidebarProps) {
  const activeSuspects = suspects.slice(0, MAX_ACTIVE_SUSPECTS);

  return (
    <div className="h-full w-full overflow-y-auto bg-gradient-to-b from-[#0d1210] to-[#080c0a] border-r border-green-900/30 p-4 space-y-4">
      <StatusIndicator
        isActive={isConnected}
        label={isConnected ? "LIVE" : "OFFLINE"}
      />
      <div className="border-t border-green-900/20" />

      <Section title="Active Tracks" color="green">
        <div className="text-lg font-bold text-white font-mono">
          {activeSuspects.length}
        </div>
        <div className="space-y-2">
          {activeSuspects.map((suspect) => (
            <Card key={suspect.id}>
              <div className="font-mono font-bold text-green-400 text-xs">
                #{suspect.id}
              </div>
              <div className="text-gray-400 text-[10px]">
                {suspect.name || "Unknown"}
              </div>
              <div className="text-[9px] text-gray-500 mt-1">
                Risk: {Math.round(Math.random() * 100)}%
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <div className="border-t border-green-900/20" />

      <Section title="Camera Nodes" color="green">
        <div className="space-y-1">
          {cameras.slice(0, MAX_CAMERAS_DISPLAY).map((cam) => (
            <div
              key={cam.id}
              className="text-xs bg-black/40 rounded border border-green-900/40 p-2 hover:border-green-600/60 transition-colors flex items-center justify-between"
            >
              <div>
                <div className="font-mono font-bold text-green-300">
                  {cam.id}
                </div>
                <div className="text-[9px] text-gray-500">
                  {cam.metadata?.location || "Unknown"}
                </div>
              </div>
              <div
                className={`w-2 h-2 rounded-full ${
                  cam.is_active ? "bg-green-500" : "bg-gray-600"
                }`}
              />
            </div>
          ))}
        </div>
      </Section>

      <div className="border-t border-green-900/20" />

      <Section title="Registry" color="red">
        <div className="text-[10px] text-gray-400 space-y-1">
          <div className="flex justify-between">
            <span>Total Suspects:</span>
            <span className="font-mono font-bold text-red-400">
              {suspects.length}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Active:</span>
            <span className="font-mono font-bold text-orange-400">
              {activeSuspects.length}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Last Update:</span>
            <span className="font-mono text-gray-500">
              {new Date().toLocaleTimeString()}
            </span>
          </div>
        </div>
      </Section>
    </div>
  );
}
