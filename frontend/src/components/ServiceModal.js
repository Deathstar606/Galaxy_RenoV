import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaArrowLeft,
  FaTimes,
  FaLightbulb,
  FaMapMarkerAlt,
  FaCrosshairs,
  FaCheckCircle,
  FaCode,
  FaCalendarCheck,
  FaMagic,
} from "react-icons/fa";
import { getServiceQuestionConfig } from "../shared/serviceQuestions";
import { resolveImageUrl } from "../shared/imageHelpers";
import { baseUrl } from "../shared/baseurl";

function buildLocalFallbackText(payload) {
  const details = (payload.responses || [])
    .filter((r) => r.selectedOption)
    .map((r) => r.selectedOption);
  let text = `Hello Galaxy Home Solutions team, I would like to book an appointment for ${payload.serviceName}.`;
  if (details.length > 0) {
    text += ` My project details include: ${details.join("; ")}.`;
  }
  if (payload.location?.address && payload.location.address !== "Current GPS Location") {
    text += ` The property is located at ${payload.location.address}.`;
  }
  text += " Please let me know your earliest availability and an estimated quote.";
  return text;
}

function ServiceModal({ service, initialLocation = "", onClose }) {
  const navigate = useNavigate();
  const config = getServiceQuestionConfig(service?.name || "");
  const questions = config.steps || [];
  const totalSteps = questions.length + 1;

  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState({});
  const [manualAddress, setManualAddress] = useState(initialLocation);
  const [geoCoords, setGeoCoords] = useState(null);
  const [geoStatus, setGeoStatus] = useState("");
  const [geoLoading, setGeoLoading] = useState(false);
  const [savedPayload, setSavedPayload] = useState(null);
  const [showJson, setShowJson] = useState(false);
  const [isDrafting, setIsDrafting] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const isLocationStep = stepIndex === questions.length;
  const isSummaryStep = Boolean(savedPayload);
  const currentQuestion = !isLocationStep ? questions[stepIndex] : null;
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : null;

  const progressPct = isSummaryStep
    ? 100
    : Math.round(((stepIndex + 1) / totalSteps) * 100);

  const handleSelectOption = (option) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        selectedOption: option,
        status: "answered",
      },
    }));
  };

  const handleBack = () => {
    if (isSummaryStep) {
      setSavedPayload(null);
      setDirection(-1);
      return;
    }
    if (stepIndex > 0) {
      setDirection(-1);
      setStepIndex((prev) => prev - 1);
    } else {
      onClose();
    }
  };

  const handleNext = () => {
    if (!isLocationStep) {
      if (currentQuestion && !answers[currentQuestion.id]) {
        setAnswers((prev) => ({
          ...prev,
          [currentQuestion.id]: {
            questionId: currentQuestion.id,
            question: currentQuestion.question,
            selectedOption: null,
            status: "skipped",
          },
        }));
      }
      setDirection(1);
      setStepIndex((prev) => prev + 1);
    } else {
      finalizeAndSave(false);
    }
  };

  const handleSkip = () => {
    if (!isLocationStep && currentQuestion) {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: {
          questionId: currentQuestion.id,
          question: currentQuestion.question,
          selectedOption: null,
          status: "skipped",
        },
      }));
      setDirection(1);
      setStepIndex((prev) => prev + 1);
    } else {
      finalizeAndSave(true);
    }
  };

  const handleRequestGeolocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus("Geolocation is not supported by your browser. Please enter your address above.");
      return;
    }
    setGeoLoading(true);
    setGeoStatus("Requesting your location permission...");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          latitude: Number(position.coords.latitude.toFixed(6)),
          longitude: Number(position.coords.longitude.toFixed(6)),
        };
        setGeoCoords(coords);
        setGeoStatus(`Location captured (${coords.latitude}, ${coords.longitude})`);
        setGeoLoading(false);
      },
      () => {
        setGeoStatus("Location permission was declined. You can type your address or postal code instead.");
        setGeoLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const finalizeAndSave = (skippedLocation) => {
    const orderedResponses = questions.map((q) => {
      return (
        answers[q.id] || {
          questionId: q.id,
          question: q.question,
          selectedOption: null,
          status: "skipped",
        }
      );
    });

    let locationObj;
    if (skippedLocation || (!manualAddress.trim() && !geoCoords)) {
      locationObj = {
        method: "skipped",
        address: "",
        coordinates: null,
      };
    } else if (geoCoords) {
      locationObj = {
        method: manualAddress.trim() ? "manual+geolocation" : "geolocation",
        address: manualAddress.trim() || "Current GPS Location",
        coordinates: geoCoords,
      };
    } else {
      locationObj = {
        method: "manual",
        address: manualAddress.trim(),
        coordinates: null,
      };
    }

    const payload = {
      serviceId: service._id || service.name,
      serviceName: service.name,
      submittedAt: new Date().toISOString(),
      responses: orderedResponses,
      location: locationObj,
    };

    try {
      const existing = JSON.parse(localStorage.getItem("galaxyServiceRequests") || "[]");
      localStorage.setItem("galaxyServiceRequests", JSON.stringify([payload, ...existing]));
      localStorage.setItem("latestServiceInquiry", JSON.stringify(payload));
    } catch (err) {
      console.warn("Unable to save to localStorage:", err);
    }

    setSavedPayload(payload);
  };

  const handleBookAppointment = async () => {
    if (!savedPayload || isDrafting) return;

    setIsDrafting(true);
    let draftText = "";
    let aiSource = "fallback";

    try {
      const res = await axios.post(
        `${baseUrl}ai/draft-appointment`,
        {
          serviceName: savedPayload.serviceName,
          responses: savedPayload.responses,
          location: savedPayload.location,
        },
        { timeout: 12000 }
      );
      if (res.data && res.data.draftText) {
        draftText = res.data.draftText;
        aiSource = res.data.source || "gemini";
      } else {
        draftText = buildLocalFallbackText(savedPayload);
      }
    } catch (err) {
      console.warn("AI draft endpoint fallback used:", err.message);
      draftText = buildLocalFallbackText(savedPayload);
    } finally {
      setIsDrafting(false);
    }

    const prefillAddress =
      savedPayload.location?.address && savedPayload.location.address !== "Current GPS Location"
        ? savedPayload.location.address
        : savedPayload.location?.coordinates
        ? `${savedPayload.location.coordinates.latitude}, ${savedPayload.location.coordinates.longitude}`
        : "";

    onClose();
    navigate("/home/contactus", {
      state: {
        prefillDescription: draftText,
        prefillAddress,
        serviceName: savedPayload.serviceName,
        aiSource,
        inquiryPayload: savedPayload,
      },
    });
  };

  const modalContent = (
    <motion.div
      className="galaxy-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !isDrafting) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 28 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        style={{
          width: "100%",
          maxWidth: "660px",
          maxHeight: "92vh",
          backgroundColor: "#ffffff",
          borderRadius: "22px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 28px 80px rgba(0, 8, 76, 0.35)",
          border: "1px solid rgba(255, 255, 255, 0.6)",
        }}
      >
        {/* Top Modal Header */}
        <div
          className="d-flex align-items-center justify-content-between px-4 py-3"
          style={{ borderBottom: "1px solid #e2e8f0", backgroundColor: "#ffffff" }}
        >
          <button
            type="button"
            onClick={handleBack}
            disabled={isDrafting}
            aria-label="Go back"
            style={{
              background: "transparent",
              border: "none",
              color: "#334155",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: isDrafting ? "not-allowed" : "pointer",
            }}
          >
            <FaArrowLeft size={16} />
          </button>

          <div className="text-center px-2">
            <div
              style={{
                fontWeight: "700",
                fontSize: "1.02rem",
                color: "#0f172a",
                lineHeight: 1.25,
              }}
            >
              {service.name}
            </div>
            <div style={{ fontSize: "0.8rem", color: "#b61414", fontWeight: "600" }}>
              {isSummaryStep
                ? "Project Details Saved"
                : isLocationStep
                ? `Step ${totalSteps} of ${totalSteps} • Location`
                : `Step ${stepIndex + 1} of ${totalSteps} • Project Details`}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isDrafting}
            aria-label="Close modal"
            style={{
              background: "transparent",
              border: "none",
              color: "#475569",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: isDrafting ? "not-allowed" : "pointer",
            }}
          >
            <FaTimes size={18} />
          </button>
        </div>

        {/* Thin Progress Bar */}
        <div style={{ width: "100%", height: "4px", backgroundColor: "#e2e8f0" }}>
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            style={{
              height: "100%",
              background: "linear-gradient(90deg, #00084c 0%, #b61414 100%)",
            }}
          />
        </div>

        {/* Scrollable Body */}
        <div style={{ padding: "24px clamp(18px, 4vw, 34px)", overflowY: "auto", flex: 1 }}>
          {!isSummaryStep && (
            <div
              className="d-flex align-items-start mb-4 p-3"
              style={{
                gap: "14px",
                backgroundColor: "#f8fafc",
                borderRadius: "14px",
                border: "1px solid #e2e8f0",
              }}
            >
              <img
                src={resolveImageUrl(service.mainImg)}
                alt={service.name}
                style={{
                  width: "68px",
                  height: "68px",
                  borderRadius: "12px",
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
              <div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: "700",
                    letterSpacing: "0.8px",
                    textTransform: "uppercase",
                    color: "#00084c",
                    marginBottom: "4px",
                  }}
                >
                  Service Overview
                </div>
                <p
                  className="mb-0"
                  style={{
                    fontSize: "0.88rem",
                    lineHeight: "1.55",
                    color: "#334155",
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          )}

          <AnimatePresence mode="wait" custom={direction}>
            {!isSummaryStep && !isLocationStep && currentQuestion && (
              <motion.div
                key={`q-${currentQuestion.id}`}
                initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
                transition={{ duration: 0.25 }}
              >
                <h4
                  className="text-center mb-3"
                  style={{
                    fontWeight: "800",
                    color: "#0f172a",
                    fontSize: "clamp(1.22rem, 2.3vw, 1.5rem)",
                    letterSpacing: "-0.015em",
                  }}
                >
                  {currentQuestion.question}
                </h4>

                <div
                  style={{
                    border: "1px solid #e2e8f0",
                    borderRadius: "14px",
                    overflow: "hidden",
                    marginBottom: "18px",
                  }}
                >
                  {currentQuestion.options.map((opt) => {
                    const isSelected = currentAnswer?.selectedOption === opt;
                    return (
                      <div
                        key={opt}
                        role="radio"
                        aria-checked={isSelected}
                        tabIndex={0}
                        className={`galaxy-option-row ${isSelected ? "is-selected" : ""}`}
                        onClick={() => handleSelectOption(opt)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleSelectOption(opt);
                          }
                        }}
                      >
                        <span
                          style={{
                            width: "21px",
                            height: "21px",
                            borderRadius: "50%",
                            border: isSelected
                              ? "6px solid #00084c"
                              : "2px solid #cbd5e1",
                            flexShrink: 0,
                            transition: "all 0.18s ease",
                            backgroundColor: "#ffffff",
                          }}
                        />
                        <span
                          style={{
                            fontSize: "0.96rem",
                            color: isSelected ? "#00084c" : "#1e293b",
                            fontWeight: isSelected ? "600" : "400",
                            lineHeight: "1.45",
                          }}
                        >
                          {opt}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {currentQuestion.suggestion && (
                  <div
                    className="d-flex align-items-start p-3"
                    style={{
                      gap: "12px",
                      borderRadius: "12px",
                      background: "rgba(241, 89, 58, 0.07)",
                      border: "1px solid rgba(241, 89, 58, 0.22)",
                    }}
                  >
                    <FaLightbulb
                      size={17}
                      style={{ color: "#b61414", marginTop: "2px", flexShrink: 0 }}
                    />
                    <div
                      style={{
                        fontSize: "0.86rem",
                        lineHeight: "1.55",
                        color: "#334155",
                      }}
                    >
                      {currentQuestion.suggestion}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {!isSummaryStep && isLocationStep && (
              <motion.div
                key="location-step"
                initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
                transition={{ duration: 0.25 }}
              >
                <h4
                  className="text-center mb-2"
                  style={{
                    fontWeight: "800",
                    color: "#0f172a",
                    fontSize: "clamp(1.22rem, 2.3vw, 1.5rem)",
                  }}
                >
                  Where is the project located?
                </h4>
                <p
                  className="text-center mb-4"
                  style={{ fontSize: "0.9rem", color: "#64748b" }}
                >
                  Enter your neighborhood or postal code, or share your current
                  location with one click.
                </p>

                <div
                  className="d-flex align-items-center px-3 py-2 mb-3"
                  style={{
                    border: "1.5px solid #cbd5e1",
                    borderRadius: "12px",
                    gap: "10px",
                    backgroundColor: "#ffffff",
                  }}
                >
                  <FaMapMarkerAlt style={{ color: "#b61414", flexShrink: 0 }} />
                  <input
                    type="text"
                    value={manualAddress}
                    onChange={(e) => setManualAddress(e.target.value)}
                    placeholder="e.g. Scarborough, ON M1B 3C6 or street address"
                    style={{
                      border: "none",
                      outline: "none",
                      width: "100%",
                      fontSize: "0.95rem",
                      padding: "6px 0",
                      color: "#0f172a",
                    }}
                  />
                </div>

                <button
                  type="button"
                  onClick={handleRequestGeolocation}
                  disabled={geoLoading}
                  className="w-100 d-flex align-items-center justify-content-center py-2 px-3 mb-2"
                  style={{
                    gap: "10px",
                    borderRadius: "12px",
                    border: "1.5px solid #00084c",
                    backgroundColor: geoCoords ? "rgba(0, 8, 76, 0.06)" : "#ffffff",
                    color: "#00084c",
                    fontWeight: "600",
                    fontSize: "0.92rem",
                    cursor: geoLoading ? "wait" : "pointer",
                  }}
                >
                  <FaCrosshairs size={15} />
                  <span>
                    {geoLoading
                      ? "Detecting Location..."
                      : geoCoords
                      ? "Current Location Captured ✓"
                      : "Use My Current Location (Requires Approval)"}
                  </span>
                </button>

                {geoStatus && (
                  <div
                    className="text-center mt-2"
                    style={{
                      fontSize: "0.83rem",
                      color: geoCoords ? "#15803d" : "#64748b",
                      fontWeight: "500",
                    }}
                  >
                    {geoStatus}
                  </div>
                )}
              </motion.div>
            )}

            {isSummaryStep && savedPayload && (
              <motion.div
                key="summary-step"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
              >
                <div className="text-center mb-4">
                  <FaCheckCircle size={44} style={{ color: "#15803d" }} className="mb-2" />
                  <h4 style={{ fontWeight: "800", color: "#00084c" }}>
                    Your Project Preferences Are Saved!
                  </h4>
                  <p className="mb-0" style={{ fontSize: "0.9rem", color: "#475569" }}>
                    Click <strong>Book Appointment</strong> to automatically craft an
                    editable formal inquiry for <strong>{savedPayload.serviceName}</strong>.
                  </p>
                </div>

                <div
                  className="p-3 mb-3"
                  style={{
                    backgroundColor: "#f8fafc",
                    borderRadius: "14px",
                    border: "1px solid #e2e8f0",
                    fontSize: "0.9rem",
                  }}
                >
                  {savedPayload.responses.map((r, i) => (
                    <div key={i} className="mb-2">
                      <div style={{ fontWeight: "700", color: "#00084c", fontSize: "0.84rem" }}>
                        {r.question}
                      </div>
                      <div style={{ color: "#334155" }}>
                        {r.selectedOption || "Skipped"}
                      </div>
                    </div>
                  ))}
                  <div className="pt-2" style={{ borderTop: "1px solid #e2e8f0" }}>
                    <div style={{ fontWeight: "700", color: "#00084c", fontSize: "0.84rem" }}>
                      Location
                    </div>
                    <div style={{ color: "#334155" }}>
                      {savedPayload.location.address || "Not provided"}
                      {savedPayload.location.coordinates &&
                        ` (${savedPayload.location.coordinates.latitude}, ${savedPayload.location.coordinates.longitude})`}
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <button
                    type="button"
                    onClick={() => setShowJson((s) => !s)}
                    className="d-inline-flex align-items-center"
                    style={{
                      gap: "6px",
                      border: "none",
                      background: "transparent",
                      color: "#475569",
                      fontSize: "0.82rem",
                      fontWeight: "600",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    <FaCode size={13} />
                    <span>{showJson ? "Hide Stored JSON" : "View Stored JSON Object"}</span>
                  </button>
                  {showJson && (
                    <pre
                      className="mt-2 p-3 mb-0"
                      style={{
                        backgroundColor: "#0f172a",
                        color: "#e2e8f0",
                        borderRadius: "12px",
                        fontSize: "0.76rem",
                        maxHeight: "180px",
                        overflow: "auto",
                      }}
                    >
                      {JSON.stringify(savedPayload, null, 2)}
                    </pre>
                  )}
                </div>

                <div
                  className="d-flex flex-column flex-sm-row justify-content-center"
                  style={{ gap: "12px" }}
                >
                  <button
                    type="button"
                    onClick={handleBookAppointment}
                    disabled={isDrafting}
                    className="d-inline-flex align-items-center justify-content-center px-4 py-2"
                    style={{
                      gap: "8px",
                      borderRadius: "999px",
                      border: "none",
                      background: "linear-gradient(135deg, #00084c 0%, #16237a 100%)",
                      color: "#ffffff",
                      fontWeight: "700",
                      fontSize: "0.94rem",
                      cursor: isDrafting ? "wait" : "pointer",
                      opacity: isDrafting ? 0.85 : 1,
                      boxShadow: "0 8px 20px rgba(0, 8, 76, 0.25)",
                    }}
                  >
                    {isDrafting ? <FaMagic size={14} /> : <FaCalendarCheck size={15} />}
                    <span>
                      {isDrafting ? "Drafting Formal Query..." : "Book Appointment"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isDrafting}
                    className="px-4 py-2"
                    style={{
                      borderRadius: "999px",
                      border: "1.5px solid #cbd5e1",
                      backgroundColor: "#ffffff",
                      color: "#334155",
                      fontWeight: "600",
                      fontSize: "0.94rem",
                      cursor: isDrafting ? "not-allowed" : "pointer",
                    }}
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions: Skip + Next */}
        {!isSummaryStep && (
          <div
            className="d-flex align-items-center justify-content-center px-4 py-3"
            style={{
              borderTop: "1px solid #e2e8f0",
              backgroundColor: "#ffffff",
              gap: "24px",
            }}
          >
            <button
              type="button"
              onClick={handleSkip}
              style={{
                border: "none",
                background: "transparent",
                color: "#0f172a",
                fontWeight: "700",
                fontSize: "0.95rem",
                padding: "10px 24px",
                cursor: "pointer",
              }}
            >
              Skip
            </button>

            <button
              type="button"
              onClick={handleNext}
              style={{
                border: "none",
                borderRadius: "999px",
                minWidth: "170px",
                padding: "12px 32px",
                background: "linear-gradient(135deg, #00084c 0%, #16237a 100%)",
                color: "#ffffff",
                fontWeight: "700",
                fontSize: "0.96rem",
                cursor: "pointer",
                boxShadow: "0 8px 20px rgba(0, 8, 76, 0.25)",
              }}
            >
              {isLocationStep ? "Save Details" : "Next"}
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );

  if (typeof document === "undefined") {
    return modalContent;
  }
  return createPortal(modalContent, document.body);
}

export default ServiceModal;
