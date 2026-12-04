import React, { useState, useEffect } from "react";
import { Navbar as BootstrapNavbar, Nav, NavItem, Container } from "reactstrap";
import { useNavigate, useLocation, Link } from "react-router-dom";
import companyLogo from "../images/updated_logo.png";
import Burger from "./Burger";
import MediaQuery from "react-responsive";
import { Link as LinkScroll } from "react-scroll";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrollTarget, setScrollTarget] = useState(null);
  const [clientRentalsCount, setClientRentalsCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const pathSegments = location.pathname.split("/").filter(Boolean);
  const endpoint = pathSegments[pathSegments.length - 1] || "home";
  const isHomeRoute =
    location.pathname === "/home" || location.pathname === "/";
  const isDarkTopRoute =
    isHomeRoute ||
    ["aboutus", "contactus", "clientdash", "admin"].includes(endpoint);
  const isOverHero = isDarkTopRoute && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const storedRentals =
      JSON.parse(localStorage.getItem("clientRentals")) || [];
    setClientRentalsCount(storedRentals.length);

    const handleStorageChange = () => {
      const updatedRentals =
        JSON.parse(localStorage.getItem("clientRentals")) || [];
      setClientRentalsCount(updatedRentals.length);
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("clientRentalsUpdated", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("clientRentalsUpdated", handleStorageChange);
    };
  }, []);

  const [currentEp, setCurrentEp] = useState(null);

  useEffect(() => {
    if (location.pathname === "/home" && scrollTarget) {
      setTimeout(() => {
        const element = document.getElementById(scrollTarget);
        if (element) {
          const offset = 88;
          const elementPosition =
            element.getBoundingClientRect().top + window.scrollY;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
        setScrollTarget(null);
      }, 450);
    }
  }, [location, scrollTarget]);

  useEffect(() => {
    setCurrentEp(endpoint);
  }, [endpoint]);

  function handleClick(targetId) {
    if (location.pathname !== "/home") {
      setScrollTarget(targetId);
      navigate("/home");
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        const offsetPosition =
          element.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    }
  }

  return (
    <header
      className={`galaxy-navbar ${
        isOverHero ? "galaxy-navbar--transparent" : "galaxy-navbar--glass"
      }`}
    >
      <Container
        fluid
        style={{
          maxWidth: "1360px",
          padding: "0 clamp(1rem, 3vw, 2.5rem)",
        }}
      >
        <BootstrapNavbar
          expand="md"
          className="d-flex align-items-center justify-content-between"
          style={{
            padding: isOverHero ? "12px 0" : "8px 0",
            transition: "padding 0.3s ease",
            backgroundColor: "transparent",
            minHeight: "64px",
          }}
        >
          <Link
            to="/home"
            aria-label="Galaxy Home Solutions Home"
            style={{
              display: "inline-flex",
              alignItems: "center",
              textDecoration: "none",
              padding: 0,
              background: "transparent",
              boxShadow: "none",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: isOverHero
                  ? "rgba(255, 255, 255, 0.9)"
                  : "transparent",
                backdropFilter: isOverHero ? "blur(14px) saturate(160%)" : "none",
                WebkitBackdropFilter: isOverHero
                  ? "blur(14px) saturate(160%)"
                  : "none",
                border: isOverHero
                  ? "1px solid rgba(255, 255, 255, 0.68)"
                  : "1px solid transparent",
                borderRadius: isOverHero ? "14px" : "8px",
                padding: isOverHero ? "5px 12px" : "2px 4px",
                boxShadow: isOverHero
                  ? "0 8px 24px rgba(0, 8, 76, 0.24)"
                  : "none",
                transition: "all 0.25s ease",
              }}
            >
              <img
                src={companyLogo}
                alt="Galaxy Home Solutions — Your Trusted Solutions For Every Corner Of Your Home"
                style={{
                  height: "clamp(48px, 4.8vw, 60px)",
                  width: "auto",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </span>
          </Link>

          <MediaQuery maxWidth={1023}>
            <Burger scrollFunc={handleClick} isOverHero={isOverHero} />
          </MediaQuery>

          <MediaQuery minWidth={1024}>
            <Nav
              className="ml-auto d-flex align-items-center"
              style={{ gap: "8px" }}
            >
              <NavItem>
                <LinkScroll
                  className={`galaxy-nav-link ${
                    isOverHero
                      ? "galaxy-nav-link--light"
                      : "galaxy-nav-link--dark"
                  }`}
                  to="serve"
                  spy={true}
                  smooth={true}
                  offset={-88}
                  duration={500}
                  onClick={() => handleClick("serve")}
                >
                  Services
                </LinkScroll>
              </NavItem>

              <NavItem>
                <Link
                  className={`galaxy-nav-link ${
                    isOverHero
                      ? "galaxy-nav-link--light"
                      : "galaxy-nav-link--dark"
                  } ${currentEp === "aboutus" ? "is-active" : ""}`}
                  to="/home/aboutus"
                >
                  About Us
                </Link>
              </NavItem>

              {clientRentalsCount > 0 && (
                <NavItem style={{ position: "relative" }}>
                  <Link
                    className={`galaxy-nav-link ${
                      isOverHero
                        ? "galaxy-nav-link--light"
                        : "galaxy-nav-link--dark"
                    } ${currentEp === "clientdash" ? "is-active" : ""}`}
                    to="/home/clientdash"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    Rented Tools
                    <span
                      style={{
                        backgroundColor: "#b61414",
                        color: "#ffffff",
                        borderRadius: "999px",
                        padding: "1px 7px",
                        fontSize: "11px",
                        fontWeight: "700",
                        lineHeight: "18px",
                      }}
                    >
                      {clientRentalsCount}
                    </span>
                  </Link>
                </NavItem>
              )}

              <NavItem className="ml-2">
                <Link
                  to="/home/contactus"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "9px 20px",
                    borderRadius: "999px",
                    fontSize: "0.92rem",
                    fontWeight: "700",
                    textDecoration: "none",
                    transition: "all 0.25s ease",
                    background: isOverHero
                      ? "rgba(255, 255, 255, 0.2)"
                      : "#00084c",
                    backdropFilter: isOverHero ? "blur(14px)" : "none",
                    WebkitBackdropFilter: isOverHero ? "blur(14px)" : "none",
                    border: isOverHero
                      ? "1px solid rgba(255, 255, 255, 0.48)"
                      : "1px solid #00084c",
                    color: "#ffffff",
                    boxShadow: isOverHero
                      ? "0 8px 24px rgba(0, 8, 76, 0.22)"
                      : "0 6px 18px rgba(0, 8, 76, 0.18)",
                  }}
                >
                  Contact Us
                </Link>
              </NavItem>
            </Nav>
          </MediaQuery>
        </BootstrapNavbar>
      </Container>
    </header>
  );
};

export default Navbar;
