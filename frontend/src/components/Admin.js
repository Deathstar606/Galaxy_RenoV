import React, { useState } from "react";
import {
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  Input,
  Container,
  Table,
} from "reactstrap";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaTools,
  FaHammer,
  FaTruck,
  FaSignOutAlt,
  FaTrash,
  FaLock,
  FaPhone,
  FaMapMarkerAlt,
  FaSyncAlt,
} from "react-icons/fa";
import ServiceForm from "../Admin Forms/ServiceForm";
import ToolsForm from "../Admin Forms/ToolsForm";
import AdminTrackButton from "../Admin Forms/AdminTrackButton";
import { baseUrl } from "../shared/baseurl";
import { resolveImageUrl } from "../shared/imageHelpers";
import axios from "axios";

const STATUS_BADGE = {
  completed: { label: "Completed", bg: "rgba(21,128,61,0.12)", color: "#15803d" },
  in_progress: { label: "Live Tracking", bg: "rgba(0,8,76,0.1)", color: "#00084c" },
  pending: { label: "Pending", bg: "rgba(180,83,9,0.12)", color: "#b45309" },
};

const Admin = (props) => {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [activeTab, setActiveTab] = useState("messages");
  const [deletingId, setDeletingId] = useState(null);

  const contactList = props.contacts?.contact || [];
  const serviceList = props.services?.services || [];
  const toolList = props.tools?.tool || [];
  const reservationList = props.reservations?.reservations || [];

  const handleRefreshAll = () => {
    if (props.fetchServices) props.fetchServices();
    if (props.fetcTools) props.fetcTools();
    if (props.fetchReservations) props.fetchReservations();
    if (props.fetchContacts) props.fetchContacts();
  };

  const deleteService = async (id) => {
    if (!window.confirm("Delete this service and its Cloudinary photo?")) return;
    const token = localStorage.getItem("token");
    setDeletingId(id);
    try {
      await axios.delete(`${baseUrl}services/${id}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (props.fetchServices) props.fetchServices();
    } catch (error) {
      console.error("Delete service error:", error.response?.data || error.message);
      alert("Failed to delete service. Please verify your admin session.");
    } finally {
      setDeletingId(null);
    }
  };

  const deleteTool = async (id) => {
    if (!window.confirm("Delete this rental tool?")) return;
    const token = localStorage.getItem("token");
    setDeletingId(id);
    try {
      await axios.delete(`${baseUrl}tools/${id}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (props.fetcTools) props.fetcTools();
    } catch (error) {
      console.error("Delete tool error:", error.response?.data || error.message);
      alert("Failed to delete tool. Please verify your admin session.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleChangeAdmin = (e) => {
    setCredentials((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitAdmin = (e) => {
    e.preventDefault();
    props.loginUser(credentials);
  };

  if (!props.auth?.isAuthenticated) {
    return (
      <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh", paddingBottom: "4rem" }}>
        <div
          className="text-center"
          style={{
            background: "linear-gradient(135deg, #00084c 0%, #0d1b6e 100%)",
            color: "#ffffff",
            paddingTop: "7.5rem",
            paddingBottom: "5rem",
          }}
        >
          <Container>
            <h1 style={{ fontWeight: "800", fontSize: "clamp(1.9rem, 3.6vw, 2.6rem)" }}>
              Galaxy Admin Console
            </h1>
            <p className="mb-0" style={{ color: "rgba(241, 245, 249, 0.85)" }}>
              Sign in to manage customer inquiries, services, tool inventory, and live deliveries.
            </p>
          </Container>
        </div>

        <Container className="d-flex justify-content-center" style={{ marginTop: "-3rem" }}>
          <div
            className="w-100 p-4 p-md-5 bg-white shadow-lg"
            style={{
              maxWidth: "460px",
              borderRadius: "22px",
              border: "1px solid rgba(0, 8, 76, 0.1)",
            }}
          >
            <div className="text-center mb-4">
              <div
                className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center"
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "16px",
                  backgroundColor: "rgba(0, 8, 76, 0.08)",
                  color: "#00084c",
                }}
              >
                <FaLock size={22} />
              </div>
              <h3 style={{ fontWeight: "800", color: "#00084c" }}>Admin Sign In</h3>
            </div>

            {props.auth?.errMess && (
              <div
                className="p-3 mb-3 text-center"
                style={{
                  borderRadius: "12px",
                  backgroundColor: "rgba(182, 20, 20, 0.08)",
                  color: "#991b1b",
                  fontSize: "0.88rem",
                  fontWeight: "600",
                }}
              >
                Invalid username or password. Please try again.
              </div>
            )}

            <Form onSubmit={handleSubmitAdmin}>
              <FormGroup>
                <Label for="username" style={{ fontWeight: "600", color: "#334155", fontSize: "0.88rem" }}>
                  Username
                </Label>
                <Input
                  type="text"
                  name="username"
                  id="username"
                  placeholder="Enter admin username"
                  style={{ borderRadius: "10px", borderColor: "#cbd5e1", padding: "10px 14px" }}
                  value={credentials.username}
                  onChange={handleChangeAdmin}
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label for="password" style={{ fontWeight: "600", color: "#334155", fontSize: "0.88rem" }}>
                  Password
                </Label>
                <Input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="Enter password"
                  style={{ borderRadius: "10px", borderColor: "#cbd5e1", padding: "10px 14px" }}
                  value={credentials.password}
                  onChange={handleChangeAdmin}
                  required
                />
              </FormGroup>
              <button
                type="submit"
                className="w-100 py-2 mt-2"
                style={{
                  border: "none",
                  borderRadius: "999px",
                  background: "linear-gradient(135deg, #00084c 0%, #16237a 100%)",
                  color: "#ffffff",
                  fontWeight: "700",
                  fontSize: "0.96rem",
                  cursor: "pointer",
                  boxShadow: "0 10px 24px rgba(0, 8, 76, 0.22)",
                }}
              >
                {props.auth?.isLoading ? "Signing In..." : "Sign In"}
              </button>
            </Form>
          </div>
        </Container>
      </div>
    );
  }

  const tabs = [
    { id: "messages", label: "Messages", icon: FaEnvelope, count: contactList.length },
    { id: "services", label: "Services", icon: FaTools, count: serviceList.length },
    { id: "tools", label: "Tools", icon: FaHammer, count: toolList.length },
    { id: "reservations", label: "Reservations", icon: FaTruck, count: reservationList.length },
  ];

  return (
    <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh", paddingBottom: "4.5rem" }}>
      {/* Branded Header Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #00084c 0%, #0d1b6e 100%)",
          color: "#ffffff",
          paddingTop: "7.25rem",
          paddingBottom: "4rem",
        }}
      >
        <Container style={{ maxWidth: "1260px" }}>
          <div
            className="d-flex flex-wrap justify-content-between align-items-center mb-4"
            style={{ gap: "14px" }}
          >
            <div>
              <div
                style={{
                  fontSize: "0.75rem",
                  fontWeight: "700",
                  letterSpacing: "1.6px",
                  textTransform: "uppercase",
                  color: "#f1593a",
                }}
              >
                Operations Console
              </div>
              <h1
                className="mb-0"
                style={{
                  fontWeight: "800",
                  fontSize: "clamp(1.75rem, 3.2vw, 2.45rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                Galaxy Admin Dashboard
              </h1>
            </div>

            <div className="d-flex align-items-center" style={{ gap: "10px" }}>
              <button
                type="button"
                onClick={handleRefreshAll}
                className="liquid-glass-badge d-inline-flex align-items-center px-3 py-2"
                style={{
                  gap: "7px",
                  borderRadius: "999px",
                  color: "#ffffff",
                  fontWeight: "600",
                  fontSize: "0.86rem",
                  cursor: "pointer",
                }}
              >
                <FaSyncAlt size={12} />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={props.logoutUser}
                className="d-inline-flex align-items-center px-4 py-2"
                style={{
                  gap: "7px",
                  border: "none",
                  borderRadius: "999px",
                  backgroundColor: "#b61414",
                  color: "#ffffff",
                  fontWeight: "700",
                  fontSize: "0.86rem",
                  cursor: "pointer",
                  boxShadow: "0 6px 18px rgba(182, 20, 20, 0.3)",
                }}
              >
                <FaSignOutAlt size={13} />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Liquid-Glass KPI Summary Row */}
          <Row>
            {tabs.map((stat) => {
              const IconComp = stat.icon;
              return (
                <Col lg={3} sm={6} xs={6} key={stat.id} className="mb-3 mb-lg-0">
                  <div
                    onClick={() => setActiveTab(stat.id)}
                    className="liquid-glass-dark-card p-3 d-flex align-items-center justify-content-between"
                    style={{ cursor: "pointer", borderRadius: "16px" }}
                  >
                    <div>
                      <div style={{ fontSize: "0.76rem", color: "rgba(226,232,240,0.8)", fontWeight: "600" }}>
                        {stat.label}
                      </div>
                      <div style={{ fontSize: "1.65rem", fontWeight: "800", color: "#ffffff" }}>
                        {stat.count}
                      </div>
                    </div>
                    <span
                      className="d-inline-flex align-items-center justify-content-center"
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "12px",
                        backgroundColor: "rgba(241, 89, 58, 0.2)",
                        color: "#f1593a",
                      }}
                    >
                      <IconComp size={18} />
                    </span>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </div>

      {/* Main Content Container */}
      <Container style={{ maxWidth: "1260px", marginTop: "-1.75rem" }}>
        {/* V2 Icon Tab Bar */}
        <div
          className="bg-white px-3 pt-3 mb-4 d-flex flex-wrap justify-content-center"
          style={{
            borderRadius: "18px",
            boxShadow: "0 10px 28px rgba(0, 8, 76, 0.08)",
            border: "1px solid rgba(0, 8, 76, 0.08)",
            gap: "clamp(12px, 4vw, 44px)",
          }}
        >
          {tabs.map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="d-inline-flex align-items-center position-relative pb-3 px-2"
                style={{
                  gap: "8px",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: isActive ? "#00084c" : "#64748b",
                  fontWeight: isActive ? "800" : "600",
                  fontSize: "0.95rem",
                }}
              >
                <IconComp size={15} style={{ color: isActive ? "#b61414" : "#64748b" }} />
                <span>{tab.label}</span>
                <span
                  style={{
                    fontSize: "0.74rem",
                    fontWeight: "700",
                    padding: "1px 8px",
                    borderRadius: "999px",
                    backgroundColor: isActive ? "rgba(0, 8, 76, 0.09)" : "#f1f5f9",
                    color: isActive ? "#00084c" : "#64748b",
                  }}
                >
                  {tab.count}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="adminTabUnderline"
                    style={{
                      position: "absolute",
                      bottom: 0,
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

        {/* MESSAGES TAB */}
        {activeTab === "messages" && (
          <Row>
            {contactList.length === 0 ? (
              <Col xs={12}>
                <div className="bg-white p-5 text-center" style={{ borderRadius: "18px", color: "#64748b" }}>
                  No appointment messages received yet.
                </div>
              </Col>
            ) : (
              contactList.map((contact) => (
                <Col md={6} xs={12} key={contact._id} className="mb-4 d-flex">
                  <div
                    className="bg-white p-4 w-100 d-flex flex-column justify-content-between"
                    style={{
                      borderRadius: "18px",
                      border: "1px solid rgba(0, 8, 76, 0.09)",
                      boxShadow: "0 10px 26px rgba(0, 8, 76, 0.06)",
                    }}
                  >
                    <div>
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h5 className="mb-1" style={{ fontWeight: "800", color: "#00084c" }}>
                            {contact.name || "Unnamed Customer"}
                          </h5>
                          {contact.createdAt && (
                            <div style={{ fontSize: "0.76rem", color: "#64748b" }}>
                              {new Date(contact.createdAt).toLocaleString()}
                            </div>
                          )}
                        </div>
                      </div>

                      <div
                        className="p-3 mb-3 d-flex flex-column"
                        style={{
                          gap: "6px",
                          backgroundColor: "#f8fafc",
                          borderRadius: "12px",
                          fontSize: "0.86rem",
                          color: "#334155",
                        }}
                      >
                        <div className="d-flex align-items-center" style={{ gap: "8px" }}>
                          <FaEnvelope size={12} style={{ color: "#b61414", flexShrink: 0 }} />
                          <a href={`mailto:${contact.email}`} style={{ color: "#0f172a" }}>
                            {contact.email}
                          </a>
                        </div>
                        <div className="d-flex align-items-center" style={{ gap: "8px" }}>
                          <FaPhone size={12} style={{ color: "#00084c", flexShrink: 0 }} />
                          <a href={`tel:${contact.phone}`} style={{ color: "#0f172a" }}>
                            {contact.phone}
                          </a>
                        </div>
                        <div className="d-flex align-items-center" style={{ gap: "8px" }}>
                          <FaMapMarkerAlt size={12} style={{ color: "#b61414", flexShrink: 0 }} />
                          <span>{contact.address || "No address provided"}</span>
                        </div>
                      </div>

                      {contact.description && (
                        <p
                          className="mb-3"
                          style={{
                            fontSize: "0.92rem",
                            lineHeight: "1.6",
                            color: "#1e293b",
                            whiteSpace: "pre-line",
                          }}
                        >
                          {contact.description}
                        </p>
                      )}
                    </div>

                    {contact.image && (
                      <div
                        style={{
                          borderRadius: "12px",
                          overflow: "hidden",
                          backgroundColor: "#f1f5f9",
                          maxHeight: "220px",
                        }}
                      >
                        <img
                          src={resolveImageUrl(contact.image)}
                          alt={contact.name}
                          style={{ width: "100%", height: "220px", objectFit: "cover" }}
                        />
                      </div>
                    )}
                  </div>
                </Col>
              ))
            )}
          </Row>
        )}

        {/* SERVICES TAB */}
        {activeTab === "services" && (
          <>
            <ServiceForm onCreated={props.fetchServices} />
            <Row>
              {serviceList.map((serve) => (
                <Col lg={4} md={6} xs={12} key={serve._id} className="mb-4 d-flex">
                  <div
                    className="bg-white w-100 d-flex flex-column justify-content-between"
                    style={{
                      borderRadius: "18px",
                      overflow: "hidden",
                      border: "1px solid rgba(0, 8, 76, 0.09)",
                      boxShadow: "0 10px 26px rgba(0, 8, 76, 0.06)",
                    }}
                  >
                    <div>
                      <img
                        src={resolveImageUrl(serve.mainImg)}
                        alt={serve.name}
                        style={{ width: "100%", height: "185px", objectFit: "cover" }}
                      />
                      <div className="p-3">
                        <h5 style={{ fontWeight: "800", color: "#00084c" }} className="mb-2">
                          {serve.name}
                        </h5>
                        <p
                          className="mb-0"
                          style={{ fontSize: "0.86rem", color: "#475569", lineHeight: "1.55" }}
                        >
                          {serve.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-3 pb-3 pt-1">
                      <button
                        type="button"
                        disabled={deletingId === serve._id}
                        onClick={() => deleteService(serve._id)}
                        className="d-inline-flex align-items-center px-3 py-1"
                        style={{
                          gap: "6px",
                          border: "1px solid rgba(182, 20, 20, 0.35)",
                          borderRadius: "999px",
                          backgroundColor: "rgba(182, 20, 20, 0.06)",
                          color: "#b61414",
                          fontWeight: "700",
                          fontSize: "0.8rem",
                          cursor: "pointer",
                        }}
                      >
                        <FaTrash size={11} />
                        <span>{deletingId === serve._id ? "Deleting..." : "Delete Service"}</span>
                      </button>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </>
        )}

        {/* TOOLS TAB */}
        {activeTab === "tools" && (
          <>
            <ToolsForm onCreated={props.fetcTools} />
            <Row>
              {toolList.map((tool) => (
                <Col lg={4} md={6} xs={12} key={tool._id} className="mb-4 d-flex">
                  <div
                    className="bg-white w-100 d-flex flex-column justify-content-between"
                    style={{
                      borderRadius: "18px",
                      overflow: "hidden",
                      border: "1px solid rgba(0, 8, 76, 0.09)",
                      boxShadow: "0 10px 26px rgba(0, 8, 76, 0.06)",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          height: "190px",
                          backgroundColor: "#f8fafc",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "12px",
                        }}
                      >
                        <img
                          src={resolveImageUrl(tool.image)}
                          alt={tool.name}
                          style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
                        />
                      </div>
                      <div className="p-3">
                        <h5 style={{ fontWeight: "800", color: "#00084c" }} className="mb-2">
                          {tool.name}
                        </h5>
                        <p
                          className="mb-3"
                          style={{ fontSize: "0.85rem", color: "#475569", lineHeight: "1.5" }}
                        >
                          {tool.description}
                        </p>
                        <Table bordered size="sm" className="text-center mb-0" style={{ fontSize: "0.78rem" }}>
                          <thead style={{ backgroundColor: "#00084c", color: "#ffffff" }}>
                            <tr>
                              <th>4 Hr</th>
                              <th>1 Day</th>
                              <th>1 Wk</th>
                              <th>4 Wks</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr style={{ fontWeight: "700", color: "#0f172a" }}>
                              {(tool.prices || []).map((p, idx) => (
                                <td key={idx}>${p} CAD</td>
                              ))}
                            </tr>
                          </tbody>
                        </Table>
                      </div>
                    </div>
                    <div className="px-3 pb-3 pt-1">
                      <button
                        type="button"
                        disabled={deletingId === tool._id}
                        onClick={() => deleteTool(tool._id)}
                        className="d-inline-flex align-items-center px-3 py-1"
                        style={{
                          gap: "6px",
                          border: "1px solid rgba(182, 20, 20, 0.35)",
                          borderRadius: "999px",
                          backgroundColor: "rgba(182, 20, 20, 0.06)",
                          color: "#b61414",
                          fontWeight: "700",
                          fontSize: "0.8rem",
                          cursor: "pointer",
                        }}
                      >
                        <FaTrash size={11} />
                        <span>{deletingId === tool._id ? "Deleting..." : "Delete Tool"}</span>
                      </button>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </>
        )}

        {/* RESERVATIONS TAB */}
        {activeTab === "reservations" && (
          <Row>
            {reservationList.length === 0 ? (
              <Col xs={12}>
                <div className="bg-white p-5 text-center" style={{ borderRadius: "18px", color: "#64748b" }}>
                  No tool rental reservations yet.
                </div>
              </Col>
            ) : (
              reservationList.map((res) => {
                const matchedTool = toolList.find((t) => t._id === res.toolId);
                const badge = STATUS_BADGE[res.trackingStatus] || STATUS_BADGE.pending;
                return (
                  <Col lg={6} xs={12} key={res._id} className="mb-4 d-flex">
                    <div
                      className="bg-white p-4 w-100"
                      style={{
                        borderRadius: "18px",
                        border: "1px solid rgba(0, 8, 76, 0.09)",
                        boxShadow: "0 10px 26px rgba(0, 8, 76, 0.06)",
                      }}
                    >
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div className="d-flex align-items-center" style={{ gap: "12px" }}>
                          {matchedTool && (
                            <img
                              src={resolveImageUrl(matchedTool.image)}
                              alt={matchedTool.name}
                              style={{
                                width: "54px",
                                height: "54px",
                                borderRadius: "12px",
                                objectFit: "cover",
                                backgroundColor: "#f8fafc",
                              }}
                            />
                          )}
                          <div>
                            <h5 className="mb-0" style={{ fontWeight: "800", color: "#00084c" }}>
                              {matchedTool ? matchedTool.name : `Tool #${(res.toolId || "").slice(0, 8)}`}
                            </h5>
                            <div style={{ fontSize: "0.78rem", color: "#64748b" }}>
                              Booked {res.createdAt ? new Date(res.createdAt).toLocaleDateString("en-CA") : ""} •{" "}
                              {res.duration} • {res.pickupMethod}
                            </div>
                          </div>
                        </div>
                        <span
                          className="px-3 py-1"
                          style={{
                            borderRadius: "999px",
                            backgroundColor: badge.bg,
                            color: badge.color,
                            fontSize: "0.76rem",
                            fontWeight: "700",
                          }}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <div
                        className="p-3 mb-2"
                        style={{
                          backgroundColor: "#f8fafc",
                          borderRadius: "12px",
                          fontSize: "0.86rem",
                          color: "#334155",
                        }}
                      >
                        <div>
                          <strong>Client:</strong> {res.name} ({res.phone} • {res.email})
                        </div>
                        <div>
                          <strong>Rental Price:</strong> ${res.price} CAD &nbsp;|&nbsp;{" "}
                          <strong>Delivery Charge:</strong> ${res.charge || 0} CAD
                        </div>
                      </div>

                      <AdminTrackButton
                        rentId={res._id}
                        initialStatus={res.trackingStatus}
                        currentLocation={res.tracking?.currentLocation}
                        onStatusUpdated={props.fetchReservations}
                      />
                    </div>
                  </Col>
                );
              })
            )}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Admin;
