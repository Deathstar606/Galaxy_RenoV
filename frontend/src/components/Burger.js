import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { NavLink, useLocation } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import "./Burger.css";

const BurgerMenu = ({ scrollFunc, isOverHero = false }) => {
  const location = useLocation();
  const [rentals, setRentals] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const storedRentals =
      JSON.parse(localStorage.getItem("clientRentals")) || [];

    if (storedRentals.length === 0) {
      setRentals([]);
    } else {
      setRentals(storedRentals);
    }
    setActiveLink(location.pathname);
  }, [location]);

  const handleNavLinkClick = (to) => {
    setTimeout(() => {
      setActiveLink(to);
    }, 300);
  };

  return (
    <div className="burger-menu d-flex align-items-center">
      {/* Inline Burger Toggle aligned cleanly inside the Navbar row */}
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={menuOpen}
        className={`burger-icon ${!isOverHero ? "burger-icon--dark" : ""}`}
        style={{ visibility: menuOpen ? "hidden" : "visible" }}
        onClick={toggleMenu}
      >
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </button>

      {/* Portal Overlay + Clickable Close Button above .menu in document.body */}
      {typeof document !== "undefined" &&
        createPortal(
          <>
            <div className={`menu ${menuOpen ? "open" : ""}`}>
              {menuOpen && (
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  className="burger-icon burger-icon--dark is-open"
                  style={{
                    position: "fixed",
                    right: "18px",
                    top: "14px",
                    zIndex: 1050,
                  }}
                  onClick={toggleMenu}
                >
                  <div className="bar open"></div>
                  <div className="bar open"></div>
                  <div className="bar open"></div>
                </button>
              )}

              <ul>
                <div className="d-flex justify-content-center p-1">
                  <li>
                    <NavLink
                      to="/home/contactus"
                      onClick={() => {
                        handleNavLinkClick("/home/contactus");
                        toggleMenu();
                      }}
                    >
                      <div
                        className={`burg-menu pr-2 pl-2 ${activeLink === "/home/contactus" ? "active" : ""}`}
                      >
                        Contact Us
                      </div>
                    </NavLink>
                  </li>
                </div>
                <div className="d-flex justify-content-center">
                  <li>
                    <NavLink
                      to="/home/aboutus"
                      onClick={() => {
                        handleNavLinkClick("/home/aboutus");
                        toggleMenu();
                      }}
                    >
                      <div
                        className={`burg-menu pr-2 pl-2 ${activeLink === "/home/aboutus" ? "active" : ""}`}
                      >
                        About us
                      </div>
                    </NavLink>
                  </li>
                </div>
                <div className="d-flex justify-content-center">
                  <li>
                    <div
                      onClick={() => {
                        scrollFunc("serve");
                        toggleMenu();
                      }}
                    >
                      <div className="burg-menu pr-2 pl-2">Services</div>
                    </div>
                  </li>
                </div>
                {rentals.length > 0 && (
                  <div className="d-flex justify-content-center">
                    <li>
                      <NavLink
                        to="/home/clientdash"
                        style={{ position: "relative", display: "inline-block" }}
                        onClick={() => {
                          handleNavLinkClick("/home/clientdash");
                          toggleMenu();
                        }}
                      >
                        <div
                          className={`burg-menu pr-2 pl-2 ${activeLink === "/home/clientdash" ? "active" : ""}`}
                        >
                          Rented Tools
                        </div>
                        <span
                          style={{
                            position: "absolute",
                            top: "-5px",
                            right: "-15px",
                            backgroundColor: "red",
                            color: "white",
                            borderRadius: "50%",
                            padding: "2px 6px",
                            fontSize: "12px",
                            fontWeight: "bold",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            minWidth: "20px",
                            height: "20px",
                            zIndex: 10,
                          }}
                        >
                          {rentals.length}
                        </span>
                      </NavLink>
                    </li>
                  </div>
                )}
                <li className="d-flex justify-content-center pt-4">
                  <div>
                    <a
                      href="https://www.facebook.com/profile.php?id=61574817508133"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#00084c" }}
                    >
                      <FaFacebook className="mr-3" size={30} />
                    </a>
                    <a
                      href="https://www.instagram.com/mynabackdrops"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#00084c" }}
                    >
                      <FaInstagram size={30} />
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </>,
          document.body
        )}
    </div>
  );
};

export default BurgerMenu;
