import React, { useEffect } from "react";
import Example from "./Navbar";
import HeroSec from "./HeroSec";
import Service from "./Services";
import Moto from "./Moto";
import Testi from "./Testimonial";
import HomeD from "./HomeDepot";
import About from "./AboutUs";
import AppointmentForm from "./Appointment";
import ClientDashboard from "./ClientDashboard";
import Admin from "./Admin";
import Footer from "./Footer";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { connect } from "react-redux";
import {
  fetcServices,
  fetcTools,
  fetchReservations,
  fetchContacts,
  loginUser,
  logoutUser,
} from "../redux/ActionCreator";

const mapStateToProps = (state) => ({
  services: state.services,
  tools: state.tools,
  reservations: state.reservations,
  contacts: state.contacts,
  auth: state.auth,
});

const mapDispatchToProps = (dispatch) => ({
  fetchServices: () => dispatch(fetcServices()),
  fetcTools: () => dispatch(fetcTools()),
  fetchReservations: () => dispatch(fetchReservations()),
  fetchContacts: () => dispatch(fetchContacts()),
  loginUser: (creds) => dispatch(loginUser(creds)),
  logoutUser: () => dispatch(logoutUser()),
});

const Home = ({ services, tools }) => (
  <motion.div
    style={{ backgroundColor: "transparent" }}
    transition={{ duration: 0.45, type: "tween", ease: "easeOut" }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <HeroSec services={services} />
    <div style={{ position: "relative", zIndex: 10, backgroundColor: "#ffffff" }}>
      <Service services={services} tools={tools} />
      <Moto />
      <Testi />
    </div>
  </motion.div>
);

const Main = (props) => {
  const location = useLocation();
  const { fetchServices, fetcTools, fetchReservations, fetchContacts } = props;

  useEffect(() => {
    fetchServices();
    fetcTools();
    if (localStorage.getItem("token")) {
      fetchReservations();
      fetchContacts();
    }
  }, [fetchServices, fetcTools, fetchReservations, fetchContacts]);

  useEffect(() => {
    if (typeof window.gtag === "function") {
      window.gtag("config", "AW-18643109810", {
        page_path: location.pathname + location.search + location.hash,
      });
    }
  }, [location.pathname, location.search, location.hash]);

  if (props.services && props.tools) {
    return (
      <div>
        <Example />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.key}>
            <Route
              path="/home"
              element={<Home services={props.services} tools={props.tools} />}
            />
            <Route
              path="/home/homed"
              element={
                <div style={{ paddingTop: "76px" }}>
                  <HomeD tools={props.tools} />
                </div>
              }
            />
            <Route path="/home/aboutus" element={<About />} />
            <Route path="/home/contactus" element={<AppointmentForm />} />
            <Route path="/home/clientdash" element={<ClientDashboard />} />
            <Route
              path="/home/admin"
              element={
                <Admin
                  auth={props.auth}
                  services={props.services}
                  tools={props.tools}
                  reservations={props.reservations}
                  contacts={props.contacts}
                  loginUser={props.loginUser}
                  logoutUser={props.logoutUser}
                  fetchServices={props.fetchServices}
                  fetcTools={props.fetcTools}
                  fetchReservations={props.fetchReservations}
                  fetchContacts={props.fetchContacts}
                />
              }
            />
            <Route path="*" element={<Navigate to="/home" />} />
          </Routes>
        </AnimatePresence>
        <div style={{ position: "relative", zIndex: 10 }}>
          <Footer />
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ minHeight: "100vh" }}
      className="d-flex justify-content-center align-items-center"
    >
      <h1>Please Wait While The Component Loads...</h1>
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(Main);
