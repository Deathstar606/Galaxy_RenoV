import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "reactstrap";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaArrowRight,
  FaStar,
  FaChevronDown,
} from "react-icons/fa";

import heroKitchen from "../images/hero/hero_1_kitchen_flooring.jpg";
import heroDeck from "../images/hero/hero_2_deck_restoration.jpg";
import heroLiving from "../images/hero/hero_3_living_room_tv_door.jpg";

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

const HeroSec = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [projectQuery, setProjectQuery] = useState("");
  const [postalInput, setPostalInput] = useState("Toronto & GTA");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useEffect(() => {
    // 3.8s slow zoom -> 1.6s pause at peak zoom -> fluid 0.95s crossfade
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5400);
    return () => clearInterval(timer);
  }, []);

  const scrollToServices = (e) => {
    if (e) e.preventDefault();
    const el = document.getElementById("serve");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const activeSlide = heroSlides[slideIndex];

  return (
    <>
      {/* 100vh flow spacer so the fixed hero stays pinned in place while content scrolls up over it */}
      <div
        aria-hidden="true"
        style={{
          height: "100vh",
          width: "100%",
          pointerEvents: "none",
        }}
      />

      <section
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "100vh",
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
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "1360px",
            padding: "4rem clamp(1.25rem, 4vw, 3.25rem) 4rem",
          }}
        >
          <div style={{ maxWidth: "600px" }}>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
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
              style={{
                color: "rgba(248, 250, 252, 0.9)",
                fontSize: "clamp(1rem, 1.4vw, 1.15rem)",
                lineHeight: "1.55",
                fontWeight: "400",
                marginBottom: "1.6rem",
                maxWidth: "480px",
              }}
            >
              Expert home services &amp; pro-grade tool rentals across the GTA.
            </motion.p>

            {/* Transparent Liquid-Glass Search Bar (Solidifies smoothly on focus) */}
            <motion.form
              onSubmit={scrollToServices}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setIsSearchFocused(false);
                }
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className={`liquid-glass-search mb-4 ${isSearchFocused ? "is-focused" : ""}`}
              style={{ maxWidth: "570px" }}
            >
              <div className="liquid-glass-search-inner">
                <div
                  className="d-flex align-items-center pb-2 mb-2"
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
                    onChange={(e) => setProjectQuery(e.target.value)}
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
                </div>

                <div
                  className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-between"
                  style={{ gap: "10px" }}
                >
                  <div
                    className="d-flex align-items-center px-3 py-2"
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
                    className="d-inline-flex align-items-center justify-content-center flex-grow-1"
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

            {/* Compact Trust Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.26 }}
              className="d-flex flex-wrap align-items-center"
              style={{ gap: "26px" }}
            >
              <div>
                <div
                  className="d-flex align-items-center"
                  style={{ gap: "5px", color: "#ffffff", fontSize: "1.3rem", fontWeight: "800" }}
                >
                  <span>4.9</span>
                  <FaStar size={14} style={{ color: "#fbbf24" }} />
                </div>
                <div style={{ color: "rgba(226, 232, 240, 0.85)", fontSize: "0.78rem" }}>
                  GTA rating
                </div>
              </div>

              <div>
                <div style={{ color: "#ffffff", fontSize: "1.3rem", fontWeight: "800" }}>
                  14+
                </div>
                <div style={{ color: "rgba(226, 232, 240, 0.85)", fontSize: "0.78rem" }}>
                  Services
                </div>
              </div>

              <div>
                <div style={{ color: "#ffffff", fontSize: "1.3rem", fontWeight: "800" }}>
                  7 Days
                </div>
                <div style={{ color: "rgba(226, 232, 240, 0.85)", fontSize: "0.78rem" }}>
                  Availability
                </div>
              </div>
            </motion.div>
          </div>
        </Container>

        {/* Bottom-Right Frosted Caption Badge */}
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
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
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
        <button
          type="button"
          onClick={scrollToServices}
          aria-label="Scroll to services"
          style={{
            position: "absolute",
            bottom: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 3,
            background: "rgba(255, 255, 255, 0.14)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            width: "38px",
            height: "38px",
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
            <FaChevronDown size={14} />
          </motion.div>
        </button>
      </section>
    </>
  );
};

export default HeroSec;
