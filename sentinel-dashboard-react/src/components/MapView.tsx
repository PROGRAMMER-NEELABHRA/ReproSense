import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { DEFAULT_MAP_CENTER } from "@/constants";

interface Detection {
  id: string;
  lat: number;
  lng: number;
  camera_id: string;
  timestamp: number;
  status: "detected" | "tracking" | "lost";
}

interface MapViewProps {
  cameras: any[];
  detections: Detection[];
}

// Red marker icon for detections
const redIcon = L.icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-red.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Green marker icon for cameras
const greenIcon = L.icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-green.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function MapContent({
  cameras,
  detections,
}: {
  cameras: any[];
  detections: Detection[];
}) {
  const map = useMap();
  const defaultCenter: [number, number] = [
    DEFAULT_MAP_CENTER.latitude,
    DEFAULT_MAP_CENTER.longitude,
  ];

  // Re-center map when cameras change
  useEffect(() => {
    if (cameras.length > 0 && map) {
      const bounds = L.latLngBounds(
        cameras.map((cam) => [
          cam.metadata?.latitude || defaultCenter[0],
          cam.metadata?.longitude || defaultCenter[1],
        ]),
      );
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [cameras, map]);

  // Get trajectory coordinates if detections exist
  const trajectoryCoords = detections
    .sort((a, b) => a.timestamp - b.timestamp)
    .map((d) => [d.lat, d.lng] as [number, number]);

  return (
    <>
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />

      {/* Render camera markers */}
      {cameras.map((cam) => {
        const lat = cam.metadata?.latitude || 22.5726;
        const lng = cam.metadata?.longitude || 88.3639;
        return (
          <Marker key={cam.id} position={[lat, lng]} icon={greenIcon}>
            <Popup>{cam.id}</Popup>
          </Marker>
        );
      })}

      {/* Render detection markers */}
      {detections.map((det) => (
        <Marker key={det.id} position={[det.lat, det.lng]} icon={redIcon}>
          <Popup>
            <div className="text-xs">
              <div className="font-bold">{det.camera_id}</div>
              <div>{new Date(det.timestamp * 1000).toLocaleTimeString()}</div>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Render trajectory line */}
      {trajectoryCoords.length > 1 && (
        <Polyline
          positions={trajectoryCoords}
          pathOptions={{
            color: "#0066ff",
            weight: 2,
            opacity: 0.7,
            dashArray: "5, 5",
          }}
        />
      )}
    </>
  );
}

export default function MapView({ cameras, detections }: MapViewProps) {
  // Default center (Kolkata area)
  const defaultCenter: [number, number] = [
    DEFAULT_MAP_CENTER.latitude,
    DEFAULT_MAP_CENTER.longitude,
  ];

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={defaultCenter}
        zoom={DEFAULT_MAP_CENTER.zoom}
        className="w-full h-full"
        style={{ zIndex: 1 }}
      >
        <MapContent cameras={cameras} detections={detections} />
      </MapContainer>

      {/* Leaflet attribution fix */}
      <style>{`
        .leaflet-container {
          background: #0a0e0c;
          font-family: 'Share Tech Mono', monospace;
        }
        .leaflet-control-attribution {
          background-color: rgba(0, 0, 0, 0.7) !important;
          color: #7a9e84 !important;
          font-size: 10px !important;
        }
        .leaflet-control-attribution a {
          color: #3ddc6e !important;
        }
        .leaflet-popup-content-wrapper {
          background-color: #0d1210 !important;
          border: 1px solid #3ddc6e !important;
        }
        .leaflet-popup-content {
          color: #3ddc6e !important;
          margin: 4px !important;
        }
      `}</style>
    </div>
  );
}
