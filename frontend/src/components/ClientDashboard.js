import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col } from "reactstrap";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import MapTracker from "../Admin Forms/MapTracker";
import {
  FaMapMarkerAlt,
  FaTools,
  FaClock,
  FaTruck,
  FaReceipt,
  FaTimes,
  FaArrowRight,
} from "react-icons/fa";
import { io } from "socket.io-client";
import { baseUrl } from "../shared/baseurl";
import axios from "axios";

const STATUS_STYLES = {
  completed: {
    label: "Completed",
    bg: "rgba(21, 128, 61, 0.12)",
    color: "#15803d",
    dot: "#16a34a",
  },
  in_progress: {
    label: "Live Tracking Active",
    bg: "rgba(0, 8, 76, 0.1)",
    color: "#00084c",
    dot: "#00084c",
  },
  pending: {
    label: "Pending Dispatch",
    bg: "rgba(180, 83, 9, 0.12)",
    color: "#b45309",
    dot: "#d97706",
  },
};

const ClientDashboard = () => {
  const [rentals, setRentals] = useState([]);
  const [activeTrackingId, setActiveTrackingId] = useState(null);
  const [toolLocation, setToolLocation] = useState(null);
  const [activeTrackingMeta, setActiveTrackingMeta] = useState({
    trackingStatus: "pending",
    destination: null,
  });

  const socketRef = useRef(null);

  useEffect(() => {
    const fetchAndSyncRentals = async () => {
      const storedRentals =
        JSON.parse(localStorage.getItem("clientRentals")) || [];

      if (storedRentals.length === 0) {
        setRentals([]);
        return;
      }

      try {
        const updatedRentals = await Promise.all(
          storedRentals.map(async (rent) => {
            try {
              const response = await axios.get(
                `${baseUrl}rents/${rent._id}/trackstat`
              );
              return {
                ...rent,
                trackingStatus: response.data.trackingStatus,
                tracking: response.data.tracking,
                destination: response.data.destination,
              };
            } catch (err) {
              console.error(`Failed to fetch status for rent ID: ${rent._id}`, err);
              return rent;
            }
          })
        );

        setRentals(updatedRentals);
        localStorage.setItem("clientRentals", JSON.stringify(updatedRentals));
      } catch (error) {
        console.error("Critical error while updating rental statuses:", error);
        setRentals(storedRentals);
      }
    };

    fetchAndSyncRentals();
  }, []);

  useEffect(() => {
    if (!activeTrackingId) return undefined;

    let cancelled = false;

    const pullLatestFromServer = async () => {
      try {
        const res = await axios.get(`${baseUrl}rents/${activeTrackingId}/trackstat`);
        if (cancelled) return;
        const { trackingStatus, tracking, destination } = res.data || {};
        setActiveTrackingMeta({
          trackingStatus: trackingStatus || "pending",
          destination: destination || null,
        });
        if (
          tracking?.currentLocation &&
          typeof tracking.currentLocation.latitude === "number" &&
          typeof tracking.currentLocation.longitude === "number"
        ) {
          setToolLocation(tracking.currentLocation);
        }
        setRentals((prev) =>
          prev.map((r) =>
            r._id === activeTrackingId ? { ...r, trackingStatus } : r
          )
        );
      } catch (err) {
        console.warn("Tracking poll warning:", err.message);
      }
    };

    // 1. Immediately hydrate persisted coordinates from MongoDB
    pullLatestFromServer();

    // 2. Hybrid real-time Socket.IO subscription
    if (!socketRef.current) {
      socketRef.current = io(baseUrl.replace(/\/$/, ""), {
        transports: ["websocket", "polling"],
      });
    }
    const socket = socketRef.current;
    socket.emit("joinTrackingRoom", activeTrackingId);

    const onLocationUpdated = (data) => {
      if (
        data &&
        typeof data.latitude === "number" &&
        typeof data.longitude === "number"
      ) {
        setToolLocation({
          latitude: data.latitude,
          longitude: data.longitude,
          updatedAt: data.updatedAt || new Date().toISOString(),
        });
        if (data.trackingStatus) {
          setActiveTrackingMeta((prev) => ({
            ...prev,
            trackingStatus: data.trackingStatus,
          }));
        }
      }
    };

    const onStatusUpdated = (data) => {
      if (data?.trackingStatus) {
        setActiveTrackingMeta((prev) => ({
          ...prev,
          trackingStatus: data.trackingStatus,
        }));
        setRentals((prev) =>
          prev.map((r) =>
            r._id === activeTrackingId
              ? { ...r, trackingStatus: data.trackingStatus }
              : r
          )
        );
      }
    };

    socket.on("locationUpdated", onLocationUpdated);
    socket.on("statusUpdated", onStatusUpdated);

    // 3. Resilient 4-second REST polling fallback (works even if WebSockets drop)
    const pollInterval = setInterval(pullLatestFromServer, 4000);

    return () => {
      cancelled = true;
      clearInterval(pollInterval);
      socket.emit("leaveTrackingRoom", activeTrackingId);
      socket.off("locationUpdated", onLocationUpdated);
      socket.off("statusUpdated", onStatusUpdated);
    };
  }, [activeTrackingId]);

  useEffect(() => {
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, []);

  const handleOpenTracker = (rent) => {
    setActiveTrackingId(rent._id);
    setActiveTrackingMeta({
      trackingStatus: rent.trackingStatus || "pending",
      destination: rent.destination || null,
    });
    if (rent.tracking?.currentLocation?.latitude) {
      setToolLocation(rent.tracking.currentLocation);
    } else {
      setToolLocation(null);
    }
  };

  const handleCloseTracker = () => {
    setActiveTrackingId(null);
    setToolLocation(null);
  };

  return (
    <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh", paddingBottom: "4rem" }}>
      <div
        className="text-center"
        style={{
          background: "linear-gradient(135deg, #00084c 0%, #0d1b6e 100%)",
          color: "#ffffff",
          paddingTop: "7.5rem",
          paddingBottom: "4rem",
        }}
      >
        <Container style={{ maxWidth: "1180px" }}>
          <h1
            className="mb-2"
            style={{
              fontSize: "clamp(1.9rem, 3.6vw, 2.7rem)",
              fontWeight: "800",
              letterSpacing: "-0.02em",
            }}
          >
            My Rented Tools
          </h1>
          <p
            className="mx-auto mb-0 px-2"
            style={{
              maxWidth: "560px",
              color: "rgba(241, 245, 249, 0.88)",
              fontSize: "clamp(0.95rem, 1.25vw, 1.04rem)",
              lineHeight: "1.6",
            }}
          >
            Track active equipment reservations, pickup details, and live delivery status.
          </p>
        </Container>
      </div>

      <Container style={{ maxWidth: "1180px", marginTop: "-2rem" }}>
        {rentals.length === 0 ? (
          <div
            className="text-center p-5 bg-white mx-auto"
            style={{
              maxWidth: "560px",
              borderRadius: "22px",
              border: "1px solid rgba(0, 8, 76, 0.08)",
              boxShadow: "0 14px 36px rgba(0, 8, 76, 0.08)",
            }}
          >
            <div
              className="mx-auto mb-3 d-flex align-items-center justify-content-center"
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "18px",
                backgroundColor: "rgba(0, 8, 76, 0.07)",
                color: "#00084c",
              }}
            >
              <FaTools size={26} />
            </div>
            <h4 style={{ fontWeight: "800", color: "#00084c" }}>
              No Active Tool Rentals Yet
            </h4>
            <p className="mb-4" style={{ color: "#475569", fontSize: "0.95rem" }}>
              Explore our professional-grade rental tools and reserve what you need in minutes.
            </p>
            <Link
              to="/home"
              className="d-inline-flex align-items-center px-4 py-2"
              style={{
                gap: "8px",
                borderRadius: "999px",
                background: "linear-gradient(135deg, #00084c 0%, #16237a 100%)",
                color: "#ffffff",
                fontWeight: "700",
                fontSize: "0.94rem",
                textDecoration: "none",
              }}
            >
              <span>Browse Tool Rentals</span>
              <FaArrowRight size={12} />
            </Link>
          </div>
        ) : (
          <Row>
            {rentals.map((rent, index) => {
              const statusInfo =
                STATUS_STYLES[rent.trackingStatus] || STATUS_STYLES.pending;
              return (
                <Col lg={4} md={6} xs={12} key={rent._id || index} className="mb-4 d-flex">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                    className="w-100 bg-white d-flex flex-column justify-content-between p-4"
                    style={{
                      borderRadius: "20px",
                      border: "1px solid rgba(0, 8, 76, 0.1)",
                      boxShadow: "0 12px 30px rgba(0, 8, 76, 0.08)",
                    }}
                  >
                    <div>
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center" style={{ gap: "8px" }}>
                          <span
                            className="d-inline-flex align-items-center justify-content-center"
                            style={{
                              width: "34px",
                              height: "34px",
                              borderRadius: "10px",
                              backgroundColor: "rgba(0, 8, 76, 0.07)",
                              color: "#00084c",
                            }}
                          >
                            <FaReceipt size={14} />
                          </span>
                          <div>
                            <div
                              style={{
                                fontSize: "0.72rem",
                                fontWeight: "700",
                                textTransform: "uppercase",
                                letterSpacing: "0.7px",
                                color: "#64748b",
                              }}
                            >
                              Order ID
                            </div>
                            <div
                              style={{
                                fontWeight: "800",
                                fontSize: "0.96rem",
                                color: "#00084c",
                              }}
                            >
                              #{(rent._id || "").substring(0, 8).toUpperCase()}
                            </div>
                          </div>
                        </div>

                        <span
                          className="d-inline-flex align-items-center px-3 py-1"
                          style={{
                            gap: "6px",
                            borderRadius: "999px",
                            backgroundColor: statusInfo.bg,
                            color: statusInfo.color,
                            fontSize: "0.78rem",
                            fontWeight: "700",
                          }}
                        >
                          <span
                            style={{
                              width: "7px",
                              height: "7px",
                              borderRadius: "50%",
                              backgroundColor: statusInfo.dot,
                            }}
                          />
                          {statusInfo.label}
                        </span>
                      </div>

                      <div
                        className="p-3 mb-4 d-flex flex-column"
                        style={{
                          gap: "10px",
                          backgroundColor: "#f8fafc",
                          borderRadius: "14px",
                          border: "1px solid #e2e8f0",
                          fontSize: "0.9rem",
                          color: "#334155",
                        }}
                      >
                        <div className="d-flex align-items-center" style={{ gap: "10px" }}>
                          <FaClock size={14} style={{ color: "#b61414", flexShrink: 0 }} />
                          <span>
                            <strong>Duration:</strong> {rent.duration}
                          </span>
                        </div>
                        <div className="d-flex align-items-center" style={{ gap: "10px" }}>
                          <FaTruck size={14} style={{ color: "#00084c", flexShrink: 0 }} />
                          <span>
                            <strong>Pickup:</strong> {rent.pickupMethod}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenTracker(rent)}
                      className="w-100 d-inline-flex align-items-center justify-content-center py-2 px-4"
                      style={{
                        gap: "8px",
                        border: "none",
                        borderRadius: "999px",
                        background: "linear-gradient(135deg, #00084c 0%, #16237a 100%)",
                        color: "#ffffff",
                        fontWeight: "700",
                        fontSize: "0.92rem",
                        cursor: "pointer",
                        boxShadow: "0 8px 20px rgba(0, 8, 76, 0.2)",
                      }}
                    >
                      <FaMapMarkerAlt size={14} />
                      <span>Track Tool Live</span>
                    </button>
                  </motion.div>
                </Col>
              );
            })}
          </Row>
        )}
      </Container>

      <AnimatePresence>
        {activeTrackingId && (
          <motion.div
            className="galaxy-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) handleCloseTracker();
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              style={{
                width: "94%",
                maxWidth: "820px",
                height: "65vh",
                backgroundColor: "#ffffff",
                borderRadius: "22px",
                overflow: "hidden",
                position: "relative",
                boxShadow: "0 28px 80px rgba(0, 8, 76, 0.35)",
                border: "1px solid rgba(255, 255, 255, 0.6)",
              }}
            >
              <button
                type="button"
                onClick={handleCloseTracker}
                aria-label="Close Tracking"
                className="d-inline-flex align-items-center px-3 py-2"
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  zIndex: 10,
                  gap: "6px",
                  cursor: "pointer",
                  border: "none",
                  borderRadius: "999px",
                  backgroundColor: "#b61414",
                  color: "#ffffff",
                  fontWeight: "700",
                  fontSize: "0.84rem",
                  boxShadow: "0 6px 16px rgba(182, 20, 20, 0.35)",
                }}
              >
                <FaTimes size={13} />
                <span>Close Tracking</span>
              </button>

              <MapTracker
                toolLocation={toolLocation}
                trackingStatus={activeTrackingMeta.trackingStatus}
                destination={activeTrackingMeta.destination}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ClientDashboard;
