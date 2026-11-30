import React, { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { FaBroadcastTower, FaCheckCircle, FaClock } from "react-icons/fa";

const CITY_COORDS = {
  Toronto: { latitude: 43.6532, longitude: -79.3832 },
  Scarborough: { latitude: 43.7731, longitude: -79.2578 },
  Ottawa: { latitude: 45.4215, longitude: -75.6972 },
  Quebec: { latitude: 46.8139, longitude: -71.208 },
};

function resolveDestinationCoords(destination) {
  if (!destination) return null;
  if (typeof destination === "string" && CITY_COORDS[destination]) {
    return CITY_COORDS[destination];
  }
  if (
    typeof destination === "object" &&
    typeof destination.latitude === "number" &&
    typeof destination.longitude === "number"
  ) {
    return destination;
  }
  return null;
}

const MapTracker = ({ toolLocation, trackingStatus = "pending", destination = null }) => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const toolMarkerRef = useRef(null);
  const destMarkerRef = useRef(null);

  useEffect(() => {
    if (mapRef.current || !mapContainerRef.current) return;

    const initialCenter = toolLocation
      ? [toolLocation.longitude, toolLocation.latitude]
      : [-79.2578, 43.7731]; // Default: Scarborough / GTA

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
      center: initialCenter,
      zoom: 12,
    });

    map.addControl(new maplibregl.NavigationControl(), "bottom-right");
    mapRef.current = map;
    toolMarkerRef.current = new maplibregl.Marker({ color: "#b61414" });
    destMarkerRef.current = new maplibregl.Marker({ color: "#00084c" });

    const resizeTimer = setTimeout(() => {
      if (mapRef.current) mapRef.current.resize();
    }, 320);

    return () => {
      clearTimeout(resizeTimer);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const destCoords = resolveDestinationCoords(destination);
    if (destCoords && destMarkerRef.current) {
      destMarkerRef.current
        .setLngLat([destCoords.longitude, destCoords.latitude])
        .setPopup(new maplibregl.Popup({ offset: 22 }).setText("Delivery Destination"))
        .addTo(map);
    }

    if (
      toolLocation &&
      typeof toolLocation.longitude === "number" &&
      typeof toolLocation.latitude === "number" &&
      toolMarkerRef.current
    ) {
      toolMarkerRef.current
        .setLngLat([toolLocation.longitude, toolLocation.latitude])
        .setPopup(new maplibregl.Popup({ offset: 22 }).setText("Live Tool Location"))
        .addTo(map);

      if (destCoords) {
        const bounds = new maplibregl.LngLatBounds()
          .extend([toolLocation.longitude, toolLocation.latitude])
          .extend([destCoords.longitude, destCoords.latitude]);
        map.fitBounds(bounds, { padding: 70, maxZoom: 15, duration: 800 });
      } else {
        map.flyTo({
          center: [toolLocation.longitude, toolLocation.latitude],
          zoom: 14.5,
          essential: true,
        });
      }
    } else if (destCoords) {
      map.flyTo({
        center: [destCoords.longitude, destCoords.latitude],
        zoom: 12,
        essential: true,
      });
    }
  }, [toolLocation, destination]);

  const formattedUpdated = toolLocation?.updatedAt
    ? new Date(toolLocation.updatedAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : null;

  const statusMeta =
    trackingStatus === "completed"
      ? { label: "Delivery Completed", color: "#15803d", icon: FaCheckCircle }
      : trackingStatus === "in_progress"
      ? { label: "Live Tracking Active", color: "#00084c", icon: FaBroadcastTower }
      : { label: "Pending Dispatch", color: "#b45309", icon: FaClock };

  const StatusIcon = statusMeta.icon;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div ref={mapContainerRef} style={{ width: "100%", height: "100%" }} />

      {/* Top-Left Live Status & Timestamp Pill */}
      <div
        style={{
          position: "absolute",
          top: "14px",
          left: "14px",
          zIndex: 5,
          background: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(0, 8, 76, 0.12)",
          borderRadius: "14px",
          padding: "8px 14px",
          boxShadow: "0 8px 24px rgba(0, 8, 76, 0.14)",
        }}
      >
        <div
          className="d-flex align-items-center"
          style={{ gap: "8px", fontWeight: "700", fontSize: "0.84rem", color: statusMeta.color }}
        >
          <StatusIcon size={13} />
          <span>{statusMeta.label}</span>
        </div>
        {formattedUpdated && (
          <div style={{ fontSize: "0.73rem", color: "#64748b", marginTop: "2px" }}>
            Last ping: {formattedUpdated}
          </div>
        )}
      </div>

      {/* Legend Pill Bottom-Left */}
      <div
        style={{
          position: "absolute",
          bottom: "14px",
          left: "14px",
          zIndex: 5,
          background: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(0, 8, 76, 0.1)",
          borderRadius: "10px",
          padding: "6px 12px",
          fontSize: "0.75rem",
          color: "#334155",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <span className="d-inline-flex align-items-center" style={{ gap: "5px" }}>
          <span
            style={{
              width: "9px",
              height: "9px",
              borderRadius: "50%",
              backgroundColor: "#b61414",
            }}
          />
          Tool / Driver
        </span>
        {resolveDestinationCoords(destination) && (
          <span className="d-inline-flex align-items-center" style={{ gap: "5px" }}>
            <span
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "50%",
                backgroundColor: "#00084c",
              }}
            />
            Destination
          </span>
        )}
      </div>

      {!toolLocation && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(0, 8, 76, 0.14)",
            padding: "14px 22px",
            borderRadius: "14px",
            fontWeight: "700",
            color: "#00084c",
            fontSize: "0.9rem",
            boxShadow: "0 12px 32px rgba(0, 8, 76, 0.16)",
            zIndex: 4,
            textAlign: "center",
            maxWidth: "320px",
          }}
        >
          {trackingStatus === "completed"
            ? "This rental delivery has been marked completed."
            : "Waiting for live dispatch coordinates — updates automatically."}
        </div>
      )}
    </div>
  );
};

export default MapTracker;
