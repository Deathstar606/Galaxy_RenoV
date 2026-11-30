import React, { useState } from "react";
import { Container, Row, Col } from "reactstrap";
import { motion, AnimatePresence } from "framer-motion";
import { FaTools, FaHammer, FaArrowRight } from "react-icons/fa";
import ServiceModal from "./ServiceModal";
import { ToolDeats } from "./HomeDepot";
import { resolveImageUrl } from "../shared/imageHelpers";

function Service({ services, tools }) {
  const serviceList = services?.services || [];
  const toolList = tools?.tool || [];

  const [activeTab, setActiveTab] = useState("services");
  const [selectedService, setSelectedService] = useState(null);
  const [selectedTool, setSelectedTool] = useState(null);

  const isLoading =
    activeTab === "services" ? services?.isLoading : tools?.isLoading;

  return (
    <section
      id="serve"
      style={{
        paddingTop: "4.5rem",
        paddingBottom: "4.5rem",
        backgroundColor: "#ffffff",
      }}
    >
      <Container style={{ maxWidth: "1260px" }}>
        {/* Header (Ref Image 4) */}
        <div className="text-center mb-4">
          <h2
            style={{
              fontSize: "clamp(1.95rem, 3.8vw, 2.85rem)",
              fontWeight: "800",
              letterSpacing: "-0.025em",
              color: "#0f172a",
              lineHeight: "1.18",
              marginBottom: "0.4rem",
            }}
          >
            Pros &amp; equipment for every project in
            <br />
            <span style={{ color: "#b61414" }}>Toronto &amp; the GTA.</span>
          </h2>
          <p
            className="mx-auto mt-2 mb-4"
            style={{
              maxWidth: "580px",
              color: "#475569",
              fontSize: "clamp(0.95rem, 1.25vw, 1.05rem)",
              lineHeight: "1.6",
            }}
          >
            Select a home service to tailor your project scope in seconds, or
            browse our professional-grade tools available to rent.
          </p>
        </div>

        {/* 2 Icon Tabs (Ref Image 4) */}
        <div
          className="d-flex justify-content-center mb-5"
          style={{ borderBottom: "1px solid #e2e8f0" }}
        >
          <div className="d-flex" style={{ gap: "clamp(24px, 6vw, 64px)" }}>
            {[
              { id: "services", label: "Services", icon: FaTools, count: serviceList.length },
              { id: "tools", label: "Tool Rentals", icon: FaHammer, count: toolList.length },
            ].map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="d-flex flex-column align-items-center position-relative pb-3 px-3"
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    color: isActive ? "#00084c" : "#64748b",
                    transition: "color 0.25s ease",
                  }}
                >
                  <div
                    className="mb-2 d-flex align-items-center justify-content-center"
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "14px",
                      backgroundColor: isActive
                        ? "rgba(0, 8, 76, 0.08)"
                        : "transparent",
                      color: isActive ? "#b61414" : "#64748b",
                      transition: "all 0.25s ease",
                    }}
                  >
                    <IconComp size={22} />
                  </div>
                  <span
                    style={{
                      fontSize: "0.98rem",
                      fontWeight: isActive ? "800" : "600",
                      letterSpacing: "0.01em",
                    }}
                  >
                    {tab.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="catalogTabUnderline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      style={{
                        position: "absolute",
                        bottom: "-1px",
                        left: 0,
                        right: 0,
                        height: "3px",
                        borderRadius: "999px",
                        backgroundColor: "#b61414",
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panels */}
        {isLoading ? (
          <div
            className="d-flex align-items-center justify-content-center w-100"
            style={{ minHeight: "380px" }}
          >
            <h4 style={{ color: "#00084c", fontWeight: "700" }}>
              Loading {activeTab === "services" ? "Services" : "Tool Rentals"}...
            </h4>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeTab === "services" ? (
              <motion.div
                key="services-grid"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
              >
                <Row>
                  {serviceList.map((service, index) => (
                    <Col
                      lg={3}
                      md={4}
                      sm={6}
                      xs={12}
                      key={service._id || index}
                      className="mb-4"
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
                        className="service-photo-card"
                        style={{ height: "245px" }}
                        onClick={() => setSelectedService(service)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedService(service);
                          }
                        }}
                      >
                        <img
                          src={resolveImageUrl(service.mainImg)}
                          alt={service.name}
                          className="service-photo-img"
                          loading="lazy"
                        />
                        <div className="service-photo-scrim" />
                        <div
                          style={{
                            position: "absolute",
                            left: "16px",
                            right: "16px",
                            bottom: "16px",
                            zIndex: 2,
                            display: "flex",
                            alignItems: "flex-end",
                            justifyContent: "space-between",
                            gap: "8px",
                          }}
                        >
                          <h5
                            className="mb-0"
                            style={{
                              color: "#ffffff",
                              fontWeight: "700",
                              fontSize: "1.04rem",
                              lineHeight: "1.3",
                              textShadow: "0 2px 10px rgba(0,0,0,0.45)",
                            }}
                          >
                            {service.name}
                          </h5>
                          <span
                            className="liquid-glass-badge d-inline-flex align-items-center justify-content-center flex-shrink-0"
                            style={{
                              width: "30px",
                              height: "30px",
                              borderRadius: "50%",
                              color: "#ffffff",
                            }}
                          >
                            <FaArrowRight size={11} />
                          </span>
                        </div>
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              </motion.div>
            ) : (
              <motion.div
                key="tools-grid"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
              >
                <Row>
                  {toolList.map((tool, index) => {
                    const lowestPrice =
                      Array.isArray(tool.prices) && tool.prices.length > 0
                        ? Math.min(...tool.prices)
                        : null;
                    return (
                      <Col
                        lg={3}
                        md={4}
                        sm={6}
                        xs={12}
                        key={tool._id || index}
                        className="mb-4"
                      >
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.15 }}
                          transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
                          className="service-photo-card"
                          style={{ height: "255px", backgroundColor: "#f8fafc" }}
                          onClick={() => setSelectedTool(tool)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedTool(tool);
                            }
                          }}
                        >
                          <img
                            src={resolveImageUrl(tool.image)}
                            alt={tool.name}
                            className="service-photo-img"
                            loading="lazy"
                          />
                          <div className="service-photo-scrim" />

                          {lowestPrice !== null && (
                            <div
                              className="liquid-glass-badge"
                              style={{
                                position: "absolute",
                                top: "12px",
                                right: "12px",
                                zIndex: 2,
                                padding: "5px 11px",
                                borderRadius: "999px",
                                backgroundColor: "rgba(0, 8, 76, 0.72)",
                                color: "#ffffff",
                                fontSize: "0.78rem",
                                fontWeight: "700",
                              }}
                            >
                              From ${lowestPrice} CAD
                            </div>
                          )}

                          <div
                            style={{
                              position: "absolute",
                              left: "16px",
                              right: "16px",
                              bottom: "16px",
                              zIndex: 2,
                              display: "flex",
                              alignItems: "flex-end",
                              justifyContent: "space-between",
                              gap: "8px",
                            }}
                          >
                            <h5
                              className="mb-0"
                              style={{
                                color: "#ffffff",
                                fontWeight: "700",
                                fontSize: "1.02rem",
                                lineHeight: "1.3",
                                textShadow: "0 2px 10px rgba(0,0,0,0.45)",
                              }}
                            >
                              {tool.name}
                            </h5>
                            <span
                              className="liquid-glass-badge d-inline-flex align-items-center justify-content-center flex-shrink-0"
                              style={{
                                width: "30px",
                                height: "30px",
                                borderRadius: "50%",
                                color: "#ffffff",
                              }}
                            >
                              <FaArrowRight size={11} />
                            </span>
                          </div>
                        </motion.div>
                      </Col>
                    );
                  })}
                </Row>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </Container>

      {/* Service Interactive Popup */}
      <AnimatePresence>
        {selectedService && (
          <ServiceModal
            service={selectedService}
            onClose={() => setSelectedService(null)}
          />
        )}
      </AnimatePresence>

      {/* Tool Rental Popup */}
      <AnimatePresence>
        {selectedTool && (
          <ToolDeats
            deats={selectedTool}
            handleHide={() => setSelectedTool(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default Service;
