import { useState, useEffect, useCallback, useMemo } from "react";
import { useApi } from "@/hooks/useApi";
import { TOAST_DURATION, POLL_INTERVAL, DEFAULT_MAP_CENTER } from "@/constants";
import Topbar from "@/components/Topbar";
import TabNav from "@/components/TabNav";
import LeftSidebar from "@/components/LeftSidebar";
import MapView from "@/components/MapView";
import RightSidebar from "@/components/RightSidebar";
import CamerasTab from "@/components/tabs/CamerasTab";
import SuspectsTab from "@/components/tabs/SuspectsTab";
import OccurrencesTab from "@/components/tabs/OccurrencesTab";
import HealthTab from "@/components/tabs/HealthTab";
import Toast from "@/components/Toast";

type ActiveTab =
  | "cameras"
  | "suspects"
  | "occurrences"
  | "health"
  | "detection-map";
type ToastType = "success" | "error" | "info";

interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("detection-map");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const api = useApi();

  useEffect(() => {
    if (!api.connected) return;

    const interval = setInterval(() => {
      api.refreshAll();
    }, POLL_INTERVAL);

    return () => clearInterval(interval);
  }, [api.connected, api.refreshAll]);

  const showToast = useCallback(
    (message: string, type: ToastType = "success") => {
      const id = Date.now().toString();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, TOAST_DURATION);
    },
    [],
  );

  const activeSuspect = api.suspects[0];

  const detections = useMemo(
    () =>
      api.occurrences.map((occ) => {
        const camera = api.cameras.find((c) => c.id === occ.camera_id);
        const lat = camera?.metadata?.latitude || DEFAULT_MAP_CENTER.latitude;
        const lng = camera?.metadata?.longitude || DEFAULT_MAP_CENTER.longitude;

        return {
          id: occ.id,
          lat,
          lng,
          camera_id: occ.camera_id,
          timestamp: occ.timestamp || Math.floor(Date.now() / 1000),
          status: "detected" as const,
        };
      }),
    [api.occurrences, api.cameras],
  );

  return (
    <div className="min-h-screen bg-tactical-base text-text-primary overflow-hidden flex flex-col">
      <div className="scanlines" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />

      <Topbar api={api} onConnect={showToast} />
      <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === "detection-map" ? (
        <div className="flex-1 flex overflow-hidden">
          {/* Left Sidebar */}
          <div className="w-64 min-w-64 overflow-hidden">
            <LeftSidebar
              cameras={api.cameras}
              suspects={api.suspects}
              isConnected={api.connected}
            />
          </div>

          {/* Center Map */}
          <div className="flex-1 overflow-hidden">
            <MapView cameras={api.cameras} detections={detections} />
          </div>

          {/* Right Sidebar */}
          <div className="w-64 min-w-64 overflow-hidden">
            <RightSidebar
              activeSuspect={activeSuspect}
              lastDetections={api.occurrences.slice(0, 8)}
            />
          </div>
        </div>
      ) : (
        <main className="p-5 min-h-[calc(100vh-56px-44px)]">
          {activeTab === "cameras" && (
            <CamerasTab api={api} onMessage={showToast} />
          )}
          {activeTab === "suspects" && (
            <SuspectsTab api={api} onMessage={showToast} />
          )}
          {activeTab === "occurrences" && (
            <OccurrencesTab api={api} onMessage={showToast} />
          )}
          {activeTab === "health" && (
            <HealthTab api={api} onMessage={showToast} />
          )}
        </main>
      )}

      {/* Toast notifications */}
      <div className="fixed bottom-6 right-6 space-y-3 z-50">
        {toasts.map((toast) => (
          <Toast key={toast.id} message={toast.message} type={toast.type} />
        ))}
      </div>
    </div>
  );
}
