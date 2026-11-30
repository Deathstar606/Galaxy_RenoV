import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container, Row, Col } from "reactstrap";
import {
  FaUsers,
  FaAward,
  FaTag,
  FaCheckCircle,
  FaSearch,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";

const motoItems = [
  {
    id: "choose-galaxy",
    icon: FaUsers,
    title: "Why Choose Galaxy Home Solutions?",
    shortSubtitle:
      "Family-owned reliability across Toronto & the GTA — we handle home improvements, repairs, and installations without the stress.",
    fullText:
      "We take pride in being a trusted and reliable family-owned business, offering homeowners peace of mind with every project. Our team understands that time is valuable, so we take care of your home improvements, repairs, and installations without the stress and hassle.",
    badge: "Fast Project Matching",
    previewTitle: "Tell us what your home needs",
    previewSearch: "Deck restoration & smart lock install",
    previewLocation: "Scarborough, ON & GTA",
    previewListTitle: "Popular Services",
    previewList: [
      "Deck Restoration & Sealing",
      "Smart Locks & Door Installation",
      "TV Wall Mounting & Shelf Mounting",
      "Kitchen Cabinet Installation",
      "Barbeque Grill Deep Cleaning",
    ],
  },
  {
    id: "craftsmanship",
    icon: FaAward,
    title: "Quality Craftsmanship, Every Time",
    shortSubtitle:
      "From small repairs to full renovations, expect laser-leveled precision, clear communication, and a spotless cleanup.",
    fullText:
      "At Galaxy Home Solutions, we believe that every home deserves top-tier craftsmanship and expert care. Whether it's a small repair, a custom renovation, or a complete makeover, we ensure seamless communication, proper budgeting, and efficient project management.",
    badge: "Precision Standards",
    previewTitle: "Galaxy Quality Inspection",
    previewSearch: "Laser-leveled & code-compliant",
    previewLocation: "Verified GTA Craftsmanship",
    previewListTitle: "Every Job Includes",
    previewList: [
      "Pre-work floor & furniture protection",
      "Heavy-load stud & masonry anchoring",
      "Moisture, level & safety calibration",
      "Complete post-job site cleanup",
      "7-day responsive customer follow-up",
    ],
  },
  {
    id: "fair-pricing",
    icon: FaTag,
    title: "Professional Service, Fair Pricing",
    shortSubtitle:
      "Every project matters — transparent CAD pricing with zero hidden fees, whether it's a single shelf or a full room.",
    fullText:
      "Unlike larger contractors who may overlook smaller jobs, we treat every project with importance, no matter the size. We offer affordable and transparent pricing with no hidden costs, making high-quality home services accessible and built to last.",
    badge: "Upfront CAD Quotes",
    previewTitle: "Transparent Estimate Breakdown",
    previewSearch: "No surprises • No hidden fees",
    previewLocation: "Written Scope Before Work Starts",
    previewListTitle: "Fair Pricing Promise",
    previewList: [
      "Clear upfront labor & material scope",
      "Small repairs welcomed with priority",
      "Bundled multi-task visit discounts",
      "Pro tool rentals starting from $12 CAD",
      "100% satisfaction walkthrough",
    ],
  },
];

function MotoVisualShowcase({ item }) {
  const IconComp = item.icon;

  return (
    <div
      style={{
        position: "relative",
        borderRadius: "28px",
        padding: "clamp(24px, 4vw, 44px)",
        background:
          "linear-gradient(145deg, rgba(0, 8, 76, 0.05) 0%, rgba(241, 89, 58, 0.08) 100%)",
        border: "1px solid rgba(0, 8, 76, 0.08)",
        overflow: "hidden",
        minHeight: "460px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Decorative Soft Glow */}
      <div
        style={{
          position: "absolute",
          width: "260px",
          height: "260px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 8, 76, 0.14) 0%, transparent 70%)",
          top: "-60px",
          right: "-60px",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "220px",
          height: "220px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(241, 89, 58, 0.16) 0%, transparent 70%)",
          bottom: "-60px",
          left: "-40px",
          pointerEvents: "none",
        }}
      />

      {/* Interactive Device / Card Preview (Inspired by Ref Image 3) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.97 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: "350px",
            backgroundColor: "#ffffff",
            borderRadius: "30px",
            padding: "22px",
            boxShadow:
              "0 24px 60px rgba(0, 8, 76, 0.16), 0 4px 14px rgba(0, 8, 76, 0.06)",
            border: "6px solid #0f172a",
          }}
        >
          {/* Phone Top Notch */}
          <div
            style={{
              width: "84px",
              height: "5px",
              borderRadius: "999px",
              backgroundColor: "#cbd5e1",
              margin: "0 auto 16px auto",
            }}
          />

          {/* Active Motto Pill */}
          <div
            className="d-inline-flex align-items-center mb-3 px-3 py-1"
            style={{
              gap: "8px",
              borderRadius: "999px",
              backgroundColor: "rgba(0, 8, 76, 0.07)",
              color: "#00084c",
              fontSize: "0.75rem",
              fontWeight: "700",
            }}
          >
            <IconComp size={13} style={{ color: "#b61414" }} />
            <span>{item.badge}</span>
          </div>

          {/* Search / Status Mock Box */}
          <div
            className="p-2 px-3 mb-2 d-flex align-items-center"
            style={{
              gap: "10px",
              borderRadius: "14px",
              border: "1.5px solid #00084c",
              backgroundColor: "#ffffff",
              fontSize: "0.84rem",
              fontWeight: "600",
              color: "#0f172a",
            }}
          >
            <FaSearch size={13} style={{ color: "#b61414", flexShrink: 0 }} />
            <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {item.previewSearch}
            </span>
          </div>

          <div
            className="p-2 px-3 mb-3 d-flex align-items-center"
            style={{
              gap: "8px",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              backgroundColor: "#f8fafc",
              fontSize: "0.8rem",
              color: "#475569",
              fontWeight: "500",
            }}
          >
            <FaMapMarkerAlt size={12} style={{ color: "#b61414", flexShrink: 0 }} />
            <span>{item.previewLocation}</span>
          </div>

          {/* Feature Checklist inside Mockup */}
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: "700",
              color: "#64748b",
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              marginBottom: "8px",
            }}
          >
            {item.previewListTitle}
          </div>

          <div className="d-flex flex-column" style={{ gap: "8px" }}>
            {item.previewList.map((line, i) => (
              <div
                key={i}
                className="d-flex align-items-center py-1"
                style={{
                  gap: "10px",
                  borderBottom:
                    i < item.previewList.length - 1 ? "1px solid #f1f5f9" : "none",
                  fontSize: "0.83rem",
                  color: "#1e293b",
                  fontWeight: "500",
                }}
              >
                <FaCheckCircle
                  size={13}
                  style={{ color: i % 2 === 0 ? "#00084c" : "#b61414", flexShrink: 0 }}
                />
                <span>{line}</span>
              </div>
            ))}
          </div>

          {/* Footer Pill inside Mockup */}
          <div
            className="mt-3 pt-2 d-flex align-items-center justify-content-between"
            style={{
              borderTop: "1px solid #e2e8f0",
              fontSize: "0.75rem",
              color: "#64748b",
            }}
          >
            <span className="d-inline-flex align-items-center" style={{ gap: "5px" }}>
              <FaShieldAlt size={11} style={{ color: "#00084c" }} /> Guaranteed Work
            </span>
            <span className="d-inline-flex align-items-center" style={{ gap: "5px" }}>
              <FaClock size={11} style={{ color: "#b61414" }} /> 7 Days/Wk
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Moto() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = motoItems[activeIndex];

  return (
    <section
      style={{
        paddingTop: "4.5rem",
        paddingBottom: "5rem",
        background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
      }}
    >
      <Container style={{ maxWidth: "1180px" }}>
        {/* Centered Header (Ref Image 3) */}
        <div className="text-center mb-5">
          <h2
            style={{
              fontSize: "clamp(1.95rem, 3.8vw, 2.85rem)",
              fontWeight: "800",
              letterSpacing: "-0.025em",
              color: "#0f172a",
              marginBottom: "0.75rem",
            }}
          >
            Why homeowners love{" "}
            <span style={{ color: "#00084c" }}>Galaxy.</span>
          </h2>
          <p
            className="mx-auto mb-0"
            style={{
              maxWidth: "560px",
              fontSize: "clamp(0.96rem, 1.25vw, 1.06rem)",
              color: "#475569",
              lineHeight: "1.6",
            }}
          >
            Every day, families across Toronto &amp; the GTA rely on Galaxy Home
            Solutions to care for their homes with honesty and precision.
          </p>
        </div>

        {/* Desktop & Tablet View: 2-Column Click-to-Switch Layout (Ref Image 3) */}
        <Row className="align-items-center d-none d-md-flex">
          <Col md={6} className="pr-md-4">
            <div className="d-flex flex-column" style={{ gap: "14px" }}>
              {motoItems.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                    className={`moto-item-card ${isActive ? "is-active" : ""}`}
                  >
                    <h4
                      className="mb-2"
                      style={{
                        fontWeight: "800",
                        fontSize: "1.28rem",
                        color: isActive ? "#00084c" : "#64748b",
                        transition: "color 0.25s ease",
                      }}
                    >
                      {item.title}
                    </h4>
                    <p
                      className="mb-0"
                      style={{
                        fontSize: "0.96rem",
                        lineHeight: "1.65",
                        color: isActive ? "#334155" : "#64748b",
                        transition: "color 0.25s ease",
                      }}
                    >
                      {isActive ? item.fullText : item.shortSubtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </Col>

          <Col md={6} className="pl-md-4">
            <MotoVisualShowcase item={activeItem} />
          </Col>
        </Row>

        {/* Mobile View: Text and Small Icon Only */}
        <div className="d-flex flex-column d-md-none" style={{ gap: "14px" }}>
          {motoItems.map((item, idx) => {
            const IconComp = item.icon;
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`moto-item-card ${isActive ? "is-active" : ""}`}
                style={{
                  backgroundColor: "#ffffff",
                  border: isActive
                    ? "1.5px solid rgba(0, 8, 76, 0.28)"
                    : "1px solid #e2e8f0",
                  padding: "18px 20px",
                }}
              >
                <div className="d-flex align-items-center mb-2" style={{ gap: "12px" }}>
                  <span
                    className="d-inline-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "10px",
                      backgroundColor: isActive
                        ? "#00084c"
                        : "rgba(0, 8, 76, 0.08)",
                      color: isActive ? "#ffffff" : "#b61414",
                    }}
                  >
                    <IconComp size={15} />
                  </span>
                  <h5
                    className="mb-0"
                    style={{
                      fontWeight: "800",
                      fontSize: "1.06rem",
                      color: "#00084c",
                    }}
                  >
                    {item.title}
                  </h5>
                </div>
                <p
                  className="mb-0"
                  style={{
                    fontSize: "0.93rem",
                    lineHeight: "1.65",
                    color: "#334155",
                  }}
                >
                  {item.fullText}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Moto;
