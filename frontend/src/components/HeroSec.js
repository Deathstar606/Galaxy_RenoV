import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "reactstrap";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaArrowRight,
  FaStar,
  FaChevronDown,
  FaTimes,
  FaSearchMinus,
  FaExternalLinkAlt,
  FaClock,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

import heroKitchen from "../images/hero/hero_1_kitchen_flooring.jpg";
import heroDeck from "../images/hero/hero_2_deck_restoration.jpg";
import heroLiving from "../images/hero/hero_3_living_room_tv_door.jpg";
import ServiceModal from "./ServiceModal";
import { searchServicesByRegex } from "../shared/serviceSearch";
import { resolveImageUrl } from "../shared/imageHelpers";

const GOOGLE_REVIEWS_URL = "https://share.google/izZ3BVMOZDxWalscH";

const googleReviewHighlights = [
  {
    reviewer: "Richard Calvert",
    meta: "Google Review • 4 months ago",
    quote:
      "Service quality was very good. Schedule and pricing were also excellent.",
  },
  {
    reviewer: "Zahin Mohammad",
    meta: "Google Review",
    quote:
      "Showed up fast, diagnosed the problem immediately, and fixed it in no time.",
  },
  {
    reviewer: "Allan Pratt",
    meta: "Google Review • 4 months ago",
    quote:
      "Responsive, trustworthy, and completed above and beyond my expectations.",
  },
  {
    reviewer: "Natalie Mathews",
    meta: "Local Guide • Google Review",
    quote:
      "Punctual, polite, and capable at an affordable price where others refused.",
  },
  {
    reviewer: "d lalsingh",
    meta: "Google Review",
    quote:
      "Pricing was fair and transparent, with no surprises. Left the space spotless.",
  },
];

const heroSlides = [
  {
    src: heroKitchen,
    category: "KITCHEN CABINETRY & FLOORING",
    caption: "Shaker cabinets, quartz island & oak flooring",
  },
  {
    src: heroDeck,
    category: "DECK RESTORATION",
    caption: "Restored & sealed cedar backyard deck",
  },
  {
    src: heroLiving,
    category: "TV MOUNTING & CARPENTRY",
    caption: "Flush mount, hidden wiring & oak shelves",
  },
];

const HeroSec = ({ services }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [projectQuery, setProjectQuery] = useState("");
  const [postalInput, setPostalInput] = useState("Toronto & GTA");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [dropdownCoords, setDropdownCoords] = useState(null);
  const searchWrapperRef = useRef(null);
  const dropdownRef = useRef(null);

  const serviceList = useMemo(() => services?.services || [], [services]);

  const matchedServices = useMemo(
    () => searchServicesByRegex(projectQuery, serviceList),
    [projectQuery, serviceList]
  );

  const showDropdown = isSearchFocused && projectQuery.trim().length > 0;

  const updateDropdownPosition = useCallback(() => {
    if (!searchWrapperRef.current) return;
    const rect = searchWrapperRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom - 14;
    const spaceAbove = rect.top - 78;
    const openUpward = spaceBelow < 250 && spaceAbove > spaceBelow;
    const maxHeight = Math.max(180, Math.min(340, openUpward ? spaceAbove : spaceBelow));

    setDropdownCoords({
      left: rect.left,
      width: rect.width,
      top: openUpward ? undefined : rect.bottom + 10,
      bottom: openUpward ? window.innerHeight - rect.top + 10 : undefined,
      openUpward,
      maxHeight,
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5400);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const reviewTimer = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % googleReviewHighlights.length);
    }, 4500);
    return () => clearInterval(reviewTimer);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      const inSearch = searchWrapperRef.current && searchWrapperRef.current.contains(e.target);
      const inDropdown = dropdownRef.current && dropdownRef.current.contains(e.target);
      if (!inSearch && !inDropdown) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    if (!showDropdown) return undefined;
    updateDropdownPosition();
    const handleScrollOrResize = () => {
      if (window.scrollY > 120) {
        setIsSearchFocused(false);
        return;
      }
      updateDropdownPosition();
    };
    window.addEventListener("resize", handleScrollOrResize);
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("scroll", handleScrollOrResize);
    };
  }, [showDropdown, projectQuery, matchedServices.length, updateDropdownPosition]);

  const scrollToServices = (e) => {
    if (e) e.preventDefault();
    if (projectQuery.trim() && matchedServices.length === 1) {
      setSelectedService(matchedServices[0]);
      setIsSearchFocused(false);
      return;
    }
    if (projectQuery.trim() && matchedServices.length > 1) {
      setIsSearchFocused(true);
      return;
    }
    const el = document.getElementById("serve");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const handleSelectMatchedService = (service) => {
    setSelectedService(service);
    setIsSearchFocused(false);
  };

  const activeSlide = heroSlides[slideIndex];

  return (
    <>
      {/* 100dvh flow spacer so the fixed hero stays pinned in place while content scrolls up over it */}
      <div
        aria-hidden="true"
        className="hero-viewport"
        style={{
          width: "100%",
          pointerEvents: "none",
        }}
      />

      <section
        className="hero-viewport"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          width: "100%",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          backgroundColor: "#00084c",
          zIndex: 1,
        }}
      >
        {/* Background Slideshow: Slow Zoom -> Pause -> Fluid Crossfade */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            overflow: "hidden",
          }}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={slideIndex}
              initial={{ opacity: 0, scale: 1 }}
              animate={{ opacity: 1, scale: 1.09 }}
              exit={{ opacity: 0, scale: 1.09 }}
              transition={{
                opacity: { duration: 0.95, ease: "easeInOut" },
                scale: { duration: 3.8, ease: "easeOut" },
              }}
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url(${activeSlide.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                willChange: "transform, opacity",
              }}
            />
          </AnimatePresence>

          {/* Subtle Directional Scrim */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(108deg, rgba(0, 8, 76, 0.72) 0%, rgba(0, 8, 76, 0.42) 50%, rgba(0, 0, 0, 0.25) 100%)",
              zIndex: 1,
            }}
          />
        </div>

        {/* Clean, Minimal Hero Content */}
        <Container
          fluid
          className="hero-content-container"
        >
          <div style={{ maxWidth: "600px" }}>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="hero-title"
              style={{
                color: "#ffffff",
                fontSize: "clamp(2.35rem, 5vw, 4rem)",
                fontWeight: "800",
                lineHeight: "1.08",
                letterSpacing: "-0.03em",
                marginBottom: "0.85rem",
                textShadow: "0 4px 24px rgba(0, 8, 76, 0.35)",
              }}
            >
              For everything your home could be.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="hero-subtitle"
              style={{
                color: "rgba(248, 250, 252, 0.9)",
                fontSize: "clamp(1rem, 1.4vw, 1.15rem)",
                lineHeight: "1.55",
                fontWeight: "400",
                marginBottom: "1.6rem",
                maxWidth: "480px",
              }}
            >
              {/* Expert home services &amp; pro-grade tool rentals across the GTA. */}
              Expert home services, repairs &amp; renovations across the GTA.
            </motion.p>

            {/* Transparent Liquid-Glass Search Bar + Regex Dropdown */}
            <div
              ref={searchWrapperRef}
              style={{ position: "relative", maxWidth: "570px", zIndex: 30 }}
              className="mb-4 hero-search-wrap"
            >
              <motion.form
                onSubmit={scrollToServices}
                onFocus={() => setIsSearchFocused(true)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className={`liquid-glass-search ${isSearchFocused ? "is-focused" : ""}`}
              >
                <div className="liquid-glass-search-inner">
                  <div
                    className="d-flex align-items-center pb-2 mb-2 hero-search-input-row"
                    style={{
                      gap: "10px",
                      borderBottom: isSearchFocused
                        ? "1px solid rgba(0, 8, 76, 0.1)"
                        : "1px solid rgba(255, 255, 255, 0.25)",
                    }}
                  >
                    <FaSearch
                      style={{
                        color: isSearchFocused ? "#00084c" : "#ffffff",
                        opacity: isSearchFocused ? 0.75 : 0.9,
                        flexShrink: 0,
                        transition: "color 0.25s ease",
                      }}
                      size={15}
                    />
                    <input
                      type="text"
                      value={projectQuery}
                      onChange={(e) => {
                        setProjectQuery(e.target.value);
                        setIsSearchFocused(true);
                      }}
                      placeholder="What project can we help with?"
                      aria-label="Describe your project or service"
                      className="liquid-glass-input"
                      style={{
                        border: "none",
                        outline: "none",
                        background: "transparent",
                        width: "100%",
                        fontSize: "0.96rem",
                        color: isSearchFocused ? "#0f172a" : "#ffffff",
                        fontWeight: "500",
                        transition: "color 0.25s ease",
                      }}
                    />
                    {projectQuery && (
                      <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => setProjectQuery("")}
                        style={{
                          border: "none",
                          background: "transparent",
                          color: isSearchFocused ? "#64748b" : "#ffffff",
                          cursor: "pointer",
                          padding: "2px 4px",
                          display: "inline-flex",
                          alignItems: "center",
                        }}
                      >
                        <FaTimes size={13} />
                      </button>
                    )}
                  </div>

                  <div
                    className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-between hero-search-actions"
                    style={{ gap: "10px" }}
                  >
                    <div
                      className="d-flex align-items-center px-3 py-2 hero-location-pill"
                      style={{
                        backgroundColor: isSearchFocused
                          ? "#f1f5f9"
                          : "rgba(255, 255, 255, 0.16)",
                        border: isSearchFocused
                          ? "1px solid transparent"
                          : "1px solid rgba(255, 255, 255, 0.26)",
                        borderRadius: "999px",
                        gap: "8px",
                        minWidth: "160px",
                        transition: "all 0.25s ease",
                      }}
                    >
                      <FaMapMarkerAlt
                        style={{
                          color: isSearchFocused ? "#b61414" : "#f1593a",
                          flexShrink: 0,
                        }}
                        size={13}
                      />
                      <input
                        type="text"
                        value={postalInput}
                        onChange={(e) => setPostalInput(e.target.value)}
                        aria-label="Service location"
                        placeholder="Postal code"
                        className="liquid-glass-input"
                        style={{
                          border: "none",
                          outline: "none",
                          background: "transparent",
                          width: "100%",
                          fontSize: "0.86rem",
                          fontWeight: "600",
                          color: isSearchFocused ? "#1e293b" : "#ffffff",
                          transition: "color 0.25s ease",
                        }}
                      />
                    </div>

                    <button
                      type="submit"
                      className="d-inline-flex align-items-center justify-content-center flex-grow-1 hero-explore-btn"
                      style={{
                        border: isSearchFocused
                          ? "none"
                          : "1px solid rgba(255, 255, 255, 0.35)",
                        borderRadius: "999px",
                        padding: "10px 22px",
                        background: isSearchFocused
                          ? "linear-gradient(135deg, #00084c 0%, #16237a 100%)"
                          : "rgba(0, 8, 76, 0.72)",
                        backdropFilter: "blur(10px)",
                        color: "#ffffff",
                        fontWeight: "700",
                        fontSize: "0.92rem",
                        gap: "8px",
                        cursor: "pointer",
                        boxShadow: "0 8px 22px rgba(0, 8, 76, 0.25)",
                        transition: "all 0.25s ease",
                      }}
                    >
                      <span>Explore Services</span>
                      <FaArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </motion.form>

            </div>

            {/* Verified Google Reviews & Business Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26 }}
              style={{ maxWidth: "570px" }}
            >
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-badge d-block text-decoration-none hero-reviews-card"
                style={{
                  borderRadius: "16px",
                  padding: "12px 16px",
                  color: "#ffffff",
                  transition: "transform 0.2s ease, background-color 0.2s ease",
                }}
              >
                <div
                  className="d-flex align-items-center justify-content-between"
                  style={{ gap: "8px" }}
                >
                  <div className="d-flex align-items-center" style={{ gap: "9px", minWidth: 0 }}>
                    <span
                      className="d-inline-flex align-items-center justify-content-center flex-shrink-0 hero-reviews-g-badge"
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        backgroundColor: "#ffffff",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
                      }}
                    >
                      <FcGoogle size={18} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="d-flex flex-wrap align-items-center" style={{ gap: "5px" }}>
                        <span
                          className="hero-reviews-score"
                          style={{ fontWeight: "800", fontSize: "1.05rem", color: "#ffffff" }}
                        >
                          5.0
                        </span>
                        <span className="d-inline-flex align-items-center" style={{ gap: "2px" }}>
                          {[...Array(5)].map((_, idx) => (
                            <FaStar key={idx} size={11} style={{ color: "#fbbf24" }} />
                          ))}
                        </span>
                        <span
                          className="hero-reviews-count"
                          style={{
                            fontSize: "0.82rem",
                            fontWeight: "600",
                            color: "rgba(241, 245, 249, 0.92)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          <span className="d-none d-sm-inline">(27 Google Reviews)</span>
                          <span className="d-inline d-sm-none">(27)</span>
                        </span>
                      </div>
                      <div
                        className="d-flex flex-wrap align-items-center hero-reviews-meta"
                        style={{
                          gap: "8px",
                          fontSize: "0.75rem",
                          color: "rgba(226, 232, 240, 0.88)",
                          marginTop: "2px",
                        }}
                      >
                        <span className="d-inline-flex align-items-center" style={{ gap: "4px", whiteSpace: "nowrap" }}>
                          <FaMapMarkerAlt size={10} style={{ color: "#f1593a", flexShrink: 0 }} />
                          <span>Scarborough &amp; GTA</span>
                        </span>
                        <span>•</span>
                        <span className="d-inline-flex align-items-center" style={{ gap: "4px", whiteSpace: "nowrap" }}>
                          <FaClock size={10} style={{ color: "#fbbf24", flexShrink: 0 }} />
                          <span>Open 24 Hours</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <span
                    className="d-inline-flex align-items-center flex-shrink-0 hero-reviews-link-pill"
                    style={{
                      gap: "5px",
                      fontSize: "0.74rem",
                      fontWeight: "700",
                      color: "#ffffff",
                      backgroundColor: "rgba(255, 255, 255, 0.16)",
                      padding: "5px 10px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.28)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <span className="d-none d-sm-inline">Google Reviews</span>
                    <span className="d-inline d-sm-none">Reviews</span>
                    <FaExternalLinkAlt size={9} />
                  </span>
                </div>

                {/* Live rotating verified Google review quote */}
                <div
                  className="mt-2 pt-2 hero-reviews-quote-wrap"
                  style={{
                    borderTop: "1px solid rgba(255, 255, 255, 0.16)",
                    minHeight: "38px",
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={reviewIndex}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.35 }}
                      className="hero-reviews-quote"
                      style={{
                        fontSize: "0.8rem",
                        lineHeight: "1.45",
                        color: "rgba(248, 250, 252, 0.94)",
                      }}
                    >
                      <span>&ldquo;{googleReviewHighlights[reviewIndex].quote}&rdquo;</span>{" "}
                      <span
                        style={{
                          fontWeight: "700",
                          color: "#fde68a",
                          whiteSpace: "nowrap",
                        }}
                      >
                        — {googleReviewHighlights[reviewIndex].reviewer}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </a>
            </motion.div>
          </div>
        </Container>

        {/* Bottom-Right Frosted Caption Badge for Active Finished Work */}
        <div
          className="d-none d-md-block"
          style={{
            position: "absolute",
            right: "clamp(1rem, 3vw, 2.25rem)",
            bottom: "24px",
            zIndex: 3,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45 }}
              className="liquid-glass-badge"
              style={{
                padding: "9px 15px",
                borderRadius: "14px",
                textAlign: "right",
                color: "#ffffff",
              }}
            >
              <div
                style={{
                  fontSize: "0.68rem",
                  fontWeight: "800",
                  letterSpacing: "1.3px",
                  textTransform: "uppercase",
                  color: "#f8fafc",
                }}
              >
                {activeSlide.category}
              </div>
              <div style={{ fontSize: "0.76rem", color: "rgba(241, 245, 249, 0.88)" }}>
                {activeSlide.caption}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom-Center Scroll Indicator */}
        {!showDropdown && (
          <button
            type="button"
            onClick={scrollToServices}
            aria-label="Scroll to services"
            className="hero-scroll-btn"
            style={{
              position: "absolute",
              bottom: "18px",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 3,
              background: "rgba(255, 255, 255, 0.14)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              cursor: "pointer",
            }}
          >
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <FaChevronDown size={13} />
            </motion.div>
          </button>
        )}
      </section>

      {/* Portaled Regex Search Suggestion Dropdown (never clipped on xs screens) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {showDropdown && dropdownCoords && (
              <motion.div
                ref={dropdownRef}
                initial={{
                  opacity: 0,
                  y: dropdownCoords.openUpward ? 8 : -8,
                  scale: 0.98,
                }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{
                  opacity: 0,
                  y: dropdownCoords.openUpward ? 6 : -6,
                  scale: 0.98,
                }}
                transition={{ duration: 0.2 }}
                role="listbox"
                aria-label="Matching services"
                style={{
                  position: "fixed",
                  left: `${dropdownCoords.left}px`,
                  width: `${dropdownCoords.width}px`,
                  top:
                    dropdownCoords.top !== undefined
                      ? `${dropdownCoords.top}px`
                      : undefined,
                  bottom:
                    dropdownCoords.bottom !== undefined
                      ? `${dropdownCoords.bottom}px`
                      : undefined,
                  maxHeight: `${dropdownCoords.maxHeight}px`,
                  overflowY: "auto",
                  background: "rgba(255, 255, 255, 0.97)",
                  backdropFilter: "blur(22px) saturate(170%)",
                  WebkitBackdropFilter: "blur(22px) saturate(170%)",
                  borderRadius: "18px",
                  border: "1px solid rgba(0, 8, 76, 0.14)",
                  boxShadow: "0 24px 60px rgba(0, 8, 76, 0.32)",
                  zIndex: 1050,
                  padding: "8px",
                }}
              >
                {matchedServices.length > 0 ? (
                  matchedServices.map((svc) => (
                    <button
                      key={svc._id || svc.name}
                      type="button"
                      role="option"
                      aria-selected="false"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleSelectMatchedService(svc)}
                      className="w-100 d-flex align-items-center justify-content-between text-left"
                      style={{
                        border: "none",
                        background: "transparent",
                        borderRadius: "12px",
                        padding: "10px 12px",
                        gap: "10px",
                        cursor: "pointer",
                        transition: "background-color 0.18s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(0, 8, 76, 0.06)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      <div className="d-flex align-items-center" style={{ gap: "12px", minWidth: 0 }}>
                        <img
                          src={resolveImageUrl(svc.mainImg)}
                          alt={svc.name}
                          style={{
                            width: "44px",
                            height: "44px",
                            borderRadius: "10px",
                            objectFit: "cover",
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div
                            style={{
                              fontWeight: "700",
                              fontSize: "0.93rem",
                              color: "#00084c",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {svc.name}
                          </div>
                          <div
                            style={{
                              fontSize: "0.78rem",
                              color: "#475569",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {svc._tagline || svc.description}
                          </div>
                        </div>
                      </div>
                      <span
                        className="d-inline-flex align-items-center flex-shrink-0"
                        style={{
                          gap: "4px",
                          fontSize: "0.78rem",
                          fontWeight: "700",
                          color: "#b61414",
                        }}
                      >
                        <span className="d-none d-sm-inline">Configure</span>
                        <FaArrowRight size={11} />
                      </span>
                    </button>
                  ))
                ) : (
                  <div
                    className="d-flex flex-column align-items-center justify-content-center text-center py-4 px-3"
                    style={{ color: "#475569" }}
                  >
                    <FaSearchMinus size={22} style={{ color: "#94a3b8" }} className="mb-2" />
                    <div style={{ fontWeight: "700", color: "#0f172a", fontSize: "0.94rem" }}>
                      No such services are available
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "#64748b", marginTop: "3px" }}>
                      Try keywords like &ldquo;deck&rdquo;, &ldquo;paint&rdquo;, &ldquo;TV mount&rdquo;, &ldquo;smart lock&rdquo;, or &ldquo;water heater&rdquo;.
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Service Details & Question Modal opened directly from Hero Search */}
      <AnimatePresence>
        {selectedService && (
          <ServiceModal
            service={selectedService}
            initialLocation={postalInput && postalInput !== "Toronto & GTA" ? postalInput : ""}
            onClose={() => setSelectedService(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default HeroSec;
