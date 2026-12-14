import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaTools,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#d8d9da", color: "#1a1d20" }}>
      {/* Top Banner Accent */}
      <div style={{ backgroundColor: "#b61414", height: "4px" }}></div>

      <Container className="pt-4 pb-4" style={{ maxWidth: "88%" }}>
        <Row className="gy-4 mb-4 pt-3">
          {/* Brand Info & Mission */}
          <Col lg={4} md={6} className="mb-4 mb-lg-0 text-left">
            <h4
              className="font-weight-bold mb-3 d-flex align-items-center"
              style={{ color: "#00084c", letterSpacing: "0.5px", gap: "10px" }}
            >
              <FaTools
                className="text-danger flex-shrink-0"
                style={{ color: "#b61414" }}
              />
              <span>Galaxy Home Solutions</span>
            </h4>
            <p
              style={{
                color: "#333a42",
                fontSize: "0.95rem",
                lineHeight: "1.6",
              }}
            >
              Trusted, family-owned handyman and home improvement services. From
              small repairs and installations to complete home renovations, we
              deliver quality craftsmanship with honesty and peace of mind.
            </p>
            <div className="d-flex mt-3" style={{ gap: "12px" }}>
              <a
                href="https://www.facebook.com/profile.php?id=61574817508133"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: "#ffffff",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#00084c",
                  transition: "all 0.2s ease",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#b61414";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#ffffff";
                  e.currentTarget.style.color = "#00084c";
                }}
              >
                <FaFacebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/mynabackdrops"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: "#ffffff",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#00084c",
                  transition: "all 0.2s ease",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#b61414";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#ffffff";
                  e.currentTarget.style.color = "#00084c";
                }}
              >
                <FaInstagram size={20} />
              </a>
            </div>
          </Col>

          {/* Quick Navigation Links */}
          <Col lg={2} md={6} xs={12} sm={6} className="mb-4 mb-lg-0 text-left">
            <h5
              className="font-weight-bold mb-3"
              style={{
                color: "#00084c",
                fontSize: "1.05rem",
                letterSpacing: "0.2px",
              }}
            >
              Quick Links
            </h5>
            <ul className="list-unstyled" style={{ fontSize: "0.93rem" }}>
              <li className="mb-2">
                <Link
                  to="/home"
                  style={{
                    color: "#334155",
                    textDecoration: "none",
                    fontWeight: "500",
                  }}
                >
                  Home
                </Link>
              </li>
              {/*               <li className="mb-2">
                <Link
                  to="/home/homed"
                  style={{ color: "#334155", textDecoration: "none", fontWeight: "500" }}
                >
                  Tool Rental
                </Link>
              </li> */}
              <li className="mb-2">
                <Link
                  to="/home/aboutus"
                  style={{
                    color: "#334155",
                    textDecoration: "none",
                    fontWeight: "500",
                  }}
                >
                  About Us
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/home/contactus"
                  style={{
                    color: "#334155",
                    textDecoration: "none",
                    fontWeight: "500",
                  }}
                >
                  Book Service
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/home/clientdash"
                  style={{
                    color: "#334155",
                    textDecoration: "none",
                    fontWeight: "500",
                  }}
                >
                  Track Order
                </Link>
              </li>
            </ul>
          </Col>

          {/* Service Area & Availability */}
          <Col lg={3} md={6} xs={12} sm={6} className="mb-4 mb-lg-0 text-left">
            <h5
              className="font-weight-bold mb-3"
              style={{
                color: "#00084c",
                fontSize: "1.05rem",
                letterSpacing: "0.2px",
              }}
            >
              Service Area & Hours
            </h5>
            <p
              style={{
                color: "#333a42",
                fontSize: "0.93rem",
                lineHeight: "1.6",
              }}
              className="mb-3"
            >
              Proudly serving <strong>Toronto, Scarborough, the GTA</strong>,
              and surrounding areas.
            </p>
            <div
              className="d-flex align-items-center mb-2 text-nowrap"
              style={{
                color: "#2d3748",
                fontSize: "clamp(0.85rem, 1vw, 0.92rem)",
                whiteSpace: "nowrap",
                flexWrap: "nowrap",
                gap: "10px",
              }}
            >
              <FaClock className="text-secondary flex-shrink-0" />
              <span style={{ whiteSpace: "nowrap", fontWeight: "500" }}>
                Available 7 Days a Week
              </span>
            </div>
            <div
              className="d-flex align-items-center text-nowrap"
              style={{
                color: "#2d3748",
                fontSize: "clamp(0.85rem, 1vw, 0.92rem)",
                whiteSpace: "nowrap",
                flexWrap: "nowrap",
                gap: "10px",
              }}
            >
              <FaMapMarkerAlt
                className="text-danger flex-shrink-0"
                style={{ color: "#b61414" }}
              />
              <span style={{ whiteSpace: "nowrap", fontWeight: "500" }}>
                Scarborough, ON & GTA
              </span>
            </div>
          </Col>

          {/* Contact Details */}
          <Col lg={3} md={6} className="mb-4 mb-lg-0 text-left">
            <h5
              className="font-weight-bold mb-3"
              style={{ color: "#00084c", fontSize: "1.1rem" }}
            >
              Contact Us
            </h5>
            <div
              className="d-flex flex-column"
              style={{ fontSize: "0.92rem", gap: "8px" }}
            >
              <a
                href="tel:6479163225"
                style={{
                  color: "#2d3748",
                  textDecoration: "none",
                  gap: "10px",
                  fontWeight: "500",
                }}
                className="d-flex align-items-center py-1"
              >
                <FaPhone style={{ color: "#b61414", flexShrink: 0 }} />
                <span>647-916-3225</span>
              </a>
              <a
                href="mailto:solutionsgalaxyhome@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#2d3748",
                  textDecoration: "none",
                  gap: "10px",
                  fontWeight: "500",
                }}
                className="d-flex align-items-center py-1 text-break"
              >
                <FaEnvelope style={{ color: "#b61414", flexShrink: 0 }} />
                <span>solutionsgalaxyhome@gmail.com</span>
              </a>
            </div>
            <div className="mt-3">
              <Link
                to="/home/contactus"
                className="btn btn-sm text-white px-3 py-2 fw-semibold"
                style={{
                  backgroundColor: "#00084c",
                  borderRadius: "20px",
                  border: "none",
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                Request Free Quote
              </Link>
            </div>
          </Col>
        </Row>

        <hr
          style={{
            borderColor: "rgba(0, 0, 0, 0.15)",
            margin: "2rem 0 1.5rem 0",
          }}
        />

        {/* Bottom Copyright */}
        <Row className="align-items-center text-center text-md-left">
          <Col md={6} className="mb-2 mb-md-0">
            <p
              className="mb-0"
              style={{ color: "#555d67", fontSize: "0.85rem" }}
            >
              &copy; {new Date().getFullYear()} Galaxy Home Solutions. All
              rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-right">
            <p
              className="mb-0"
              style={{ color: "#555d67", fontSize: "0.85rem" }}
            >
              Trusted Handyman Service for Every Corner of Your House
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
