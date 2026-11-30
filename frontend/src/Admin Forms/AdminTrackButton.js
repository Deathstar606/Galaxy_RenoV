import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import {
  FaBroadcastTower,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaLocationArrow,
} from "react-icons/fa";
import { baseUrl } from "../shared/baseurl";

const GTA_WAYPOINTS = [
  { label: "Scarborough HQ", latitude: 43.7731, longitude: -79.2578 },
  { label: "Downtown Toronto", latitude: 43.6532, longitude: -79.3832 },
  { label: "North York", latitude: 43.7615, longitude: -79.4111 },
  { label: "Etobicoke", latitude: 43.6205, longitude: -79.5132 },
];

const AdminTrackButton = ({
  rentId,
  initialStatus,
  currentLocation,
  onStatusUpdated,
}) => {
  const [status, setStatus] = useState(initialStatus || "pending");
  const [gpsActive, setGpsActive] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [showPinMenu, setShowPinMenu] = useState(false);
  const [lastCoords, setLastCoords] = useState(currentLocation || null);

  const watchIdRef = useRef(null);
  const socketRef = useRef(null);
  const lastPushRef = useRef(0);

  useEffect(() => {
    setStatus(initialStatus || "pending");
  }, [initialStatus]);

  useEffect(() => {
    if (currentLocation) setLastCoords(currentLocation);
  }, [currentLocation]);

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && "geolocation" in navigator) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, []);

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  const ensureSocket = () => {
    if (!socketRef.current) {
      socketRef.current = io(baseUrl.replace(/\/$/, ""), {
        transports: ["websocket", "polling"],
      });
    }
    return socketRef.current;
  };

  const persistAndBroadcastLocation = async (latitude, longitude, label) => {
    const lat = Number(latitude);
    const lng = Number(longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

    const sock = ensureSocket();
    sock.emit("updateLocation", { rentId, latitude: lat, longitude: lng });

    try {
      const res = await axios.post(
        `${baseUrl}rents/${rentId}/location`,
        { latitude: lat, longitude: lng },
        { headers: getAuthHeaders() }
      );
      setStatus(res.data?.trackingStatus || "in_progress");
      setLastCoords({
        latitude: lat,
        longitude: lng,
        updatedAt: new Date().toISOString(),
      });
      setFeedback(
        label
          ? `Pinned at ${label} (${lat.toFixed(4)}, ${lng.toFixed(4)})`
          : `Location synced (${lat.toFixed(4)}, ${lng.toFixed(4)})`
      );
      if (onStatusUpdated) onStatusUpdated();
    } catch (err) {
      console.error("Failed to persist location:", err);
      setFeedback("Unable to save coordinates. Verify admin session.");
    }
  };

  const updateStatusOnServer = async (nextStatus) => {
    setBusy(true);
    try {
      await axios.post(
        `${baseUrl}rents/${rentId}/trackstat`,
        { trackingStatus: nextStatus },
        { headers: getAuthHeaders() }
      );
      setStatus(nextStatus);
      if (onStatusUpdated) onStatusUpdated();
      return true;
    } catch (err) {
      console.error("Failed to update tracking status:", err);
      setFeedback("Status update failed. Please re-login as admin.");
      return false;
    } finally {
      setBusy(false);
    }
  };

  const handleStartGpsTracking = async () => {
    const ok = await updateStatusOnServer("in_progress");
    if (!ok) return;

    if (!("geolocation" in navigator)) {
      setFeedback("Browser GPS unavailable — use 'Pin Location' below instead.");
      setShowPinMenu(true);
      return;
    }

    setGpsActive(true);
    setFeedback("Live GPS active — syncing coordinates...");

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const now = Date.now();
        if (now - lastPushRef.current < 3500) return;
        lastPushRef.current = now;
        persistAndBroadcastLocation(
          position.coords.latitude,
          position.coords.longitude
        );
      },
      (error) => {
        console.warn("GPS watch error:", error.message);
        setGpsActive(false);
        setFeedback("GPS permission blocked — use 'Pin Location' below.");
        setShowPinMenu(true);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleStopTracking = async () => {
    if (watchIdRef.current !== null && "geolocation" in navigator) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setGpsActive(false);
    setShowPinMenu(false);
    const ok = await updateStatusOnServer("completed");
    if (ok) {
      setFeedback("Marked completed and stopped live broadcast.");
    }
  };

  const handlePushWaypoint = async (wp) => {
    setBusy(true);
    await persistAndBroadcastLocation(wp.latitude, wp.longitude, wp.label);
    setShowPinMenu(false);
    setBusy(false);
  };

  return (
    <div className="mt-3">
      <div className="d-flex flex-wrap align-items-center" style={{ gap: "8px" }}>
        {status !== "completed" && !gpsActive && (
          <button
            type="button"
            disabled={busy}
            onClick={handleStartGpsTracking}
            className="d-inline-flex align-items-center px-3 py-2"
            style={{
              gap: "6px",
              border: "none",
              borderRadius: "999px",
              background: "linear-gradient(135deg, #00084c 0%, #16237a 100%)",
              color: "#ffffff",
              fontWeight: "700",
              fontSize: "0.82rem",
              cursor: busy ? "wait" : "pointer",
            }}
          >
            <FaBroadcastTower size={12} />
            <span>{status === "in_progress" ? "Resume Live GPS" : "Start Live GPS"}</span>
          </button>
        )}

        {status !== "completed" && (
          <button
            type="button"
            disabled={busy}
            onClick={() => setShowPinMenu((prev) => !prev)}
            className="d-inline-flex align-items-center px-3 py-2"
            style={{
              gap: "6px",
              border: "1.5px solid #00084c",
              borderRadius: "999px",
              background: "#ffffff",
              color: "#00084c",
              fontWeight: "700",
              fontSize: "0.82rem",
              cursor: "pointer",
            }}
          >
            <FaLocationArrow size={11} />
            <span>Pin Location</span>
          </button>
        )}

        {status === "in_progress" && (
          <button
            type="button"
            disabled={busy}
            onClick={handleStopTracking}
            className="d-inline-flex align-items-center px-3 py-2"
            style={{
              gap: "6px",
              border: "none",
              borderRadius: "999px",
              backgroundColor: "#b61414",
              color: "#ffffff",
              fontWeight: "700",
              fontSize: "0.82rem",
              cursor: busy ? "wait" : "pointer",
            }}
          >
            <FaCheckCircle size={12} />
            <span>Complete Delivery</span>
          </button>
        )}
      </div>

      {showPinMenu && status !== "completed" && (
        <div
          className="mt-2 p-2"
          style={{
            backgroundColor: "#f8fafc",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
          }}
        >
          <div style={{ fontSize: "0.75rem", fontWeight: "700", color: "#475569", marginBottom: "6px" }}>
            Push instant GTA checkpoint to live map:
          </div>
          <div className="d-flex flex-wrap" style={{ gap: "6px" }}>
            {GTA_WAYPOINTS.map((wp) => (
              <button
                key={wp.label}
                type="button"
                disabled={busy}
                onClick={() => handlePushWaypoint(wp)}
                className="d-inline-flex align-items-center px-2 py-1"
                style={{
                  gap: "4px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  backgroundColor: "#ffffff",
                  color: "#0f172a",
                  fontSize: "0.76rem",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                <FaMapMarkerAlt size={10} style={{ color: "#b61414" }} />
                <span>{wp.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {(feedback || lastCoords?.latitude) && (
        <div
          className="mt-2"
          style={{ fontSize: "0.78rem", color: "#475569", fontWeight: "500" }}
        >
          {feedback ||
            `Last synced: ${Number(lastCoords.latitude).toFixed(4)}, ${Number(
              lastCoords.longitude
            ).toFixed(4)}`}
        </div>
      )}
    </div>
  );
};

export default AdminTrackButton;
