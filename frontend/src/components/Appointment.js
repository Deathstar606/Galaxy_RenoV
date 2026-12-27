import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Row,
  Form,
  FormGroup,
  Label,
  Input,
  Container,
  Col,
  CardImg,
} from "reactstrap";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaMagic,
  FaCheckCircle,
  FaExclamationTriangle,
  FaEdit,
} from "react-icons/fa";
import { baseUrl } from "../shared/baseurl";
import axios from "axios";
import contact from "../images/contact2.jpg";

const uploadToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "galaxyReno_up");
  formData.append("folder", "galaxyReno/contacts");

  try {
    const response = await fetch(
      "https://api.cloudinary.com/v1_1/drliblpx7/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );
    const data = await response.json();
    return data.secure_url;
  } catch (error) {
    console.error("Cloudinary Upload Error:", error);
    return null;
  }
};

const AppointmentForm = () => {
  const location = useLocation();
  const navState = location.state || {};

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: navState.prefillAddress || "",
    description: navState.prefillDescription || "",
    mainImg: null,
  });

  const [draftMeta, setDraftMeta] = useState(
    navState.prefillDescription
      ? {
          serviceName: navState.serviceName || "",
          aiSource: navState.aiSource || "gemini",
        }
      : null
  );

  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [statusBanner, setStatusBanner] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (location.state?.prefillAddress || location.state?.prefillDescription) {
      setFormData((prev) => ({
        ...prev,
        address: location.state?.prefillAddress || prev.address,
        description: location.state?.prefillDescription || prev.description,
      }));
      if (location.state?.prefillDescription) {
        setDraftMeta({
          serviceName: location.state?.serviceName || "",
          aiSource: location.state?.aiSource || "gemini",
        });
      }
    }
  }, [location.state]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImagePreview(URL.createObjectURL(file));
    setFormData({ ...formData, mainImg: file });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusBanner(null);

    const { name, phone, email, address, description } = formData;
    if (!name.trim() || !phone.trim() || !email.trim() || !address.trim() || !description.trim()) {
      setStatusBanner({
        type: "error",
        text: "Please fill in all required fields before submitting your appointment request.",
      });
      return;
    }

    const requestData = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      description: description.trim(),
    };

    try {
      setIsSubmitting(true);
      setUploadProgress(0);

      if (formData.mainImg) {
        const mainImgUrl = await uploadToCloudinary(formData.mainImg);
        if (mainImgUrl) {
          requestData.mainImgUrl = mainImgUrl;
        }
      }

      await axios.post(`${baseUrl}contact`, requestData, {
        headers: { "Content-Type": "application/json" },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(percent);
          }
        },
      });

      if (typeof window.gtag === "function") {
        window.gtag("event", "conversion", {
          send_to: "AW-18643109810/NVJUCJWXmNIdELKP3blF",
        });
      }

      setStatusBanner({
        type: "success",
        text: "Your appointment request has been submitted! Our team will respond shortly.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        description: "",
        mainImg: null,
      });
      setImagePreview(null);
      setDraftMeta(null);
    } catch (error) {
      console.error("Appointment submission error:", error);
      setStatusBanner({
        type: "error",
        text: "Something went wrong submitting your request. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
      setUploadProgress(0);
    }
  };

  return (
    <motion.div
      transition={{ duration: 0.45, type: "tween", ease: "easeOut" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ backgroundColor: "#f8fafc", minHeight: "100vh" }}
    >
      {/* Header Banner */}
      <div
        className="text-center"
        style={{
          background: "linear-gradient(135deg, #00084c 0%, #0d1b6e 100%)",
          color: "white",
          paddingTop: "7.5rem",
          paddingBottom: "5.25rem",
        }}
      >
        <Container>
          <h1
            className="mb-2"
            style={{
              fontSize: "clamp(2rem, 3.8vw, 2.75rem)",
              fontWeight: "800",
              letterSpacing: "-0.02em",
            }}
          >
            Book an Appointment
          </h1>
          <p
            className="mx-auto mb-0 px-2"
            style={{
              maxWidth: "650px",
              color: "rgba(241, 245, 249, 0.9)",
              fontSize: "clamp(0.95rem, 1.3vw, 1.05rem)",
              lineHeight: "1.6",
            }}
          >
            Tell us about your home improvement or repair project and get a
            quick, personalized consultation &amp; quote.
          </p>
        </Container>
      </div>

      <Container
        className="d-flex justify-content-center"
        style={{ marginTop: "-3rem", marginBottom: "5rem" }}
      >
        <div
          className="w-100 p-4 p-md-5 bg-white shadow-lg"
          style={{
            maxWidth: "860px",
            borderRadius: "22px",
            border: "1px solid #e2e8f0",
          }}
        >
          <Form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              <motion.div
                key="details"
                transition={{ duration: 0.35, type: "tween", ease: "easeOut" }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
              >
                <div className="border-bottom pb-3 mb-4 text-center text-md-left">
                  <h3 style={{ fontWeight: "800", color: "#00084c" }} className="mb-1">
                    Project &amp; Contact Information
                  </h3>
                  <p className="text-muted mb-0" style={{ fontSize: "0.92rem" }}>
                    Review your details below — we usually respond within a few hours.
                  </p>
                </div>

                {statusBanner && (
                  <div
                    className="d-flex align-items-center p-3 mb-4"
                    style={{
                      gap: "12px",
                      borderRadius: "12px",
                      backgroundColor:
                        statusBanner.type === "success"
                          ? "rgba(21, 128, 61, 0.08)"
                          : "rgba(182, 20, 20, 0.08)",
                      border:
                        statusBanner.type === "success"
                          ? "1px solid rgba(21, 128, 61, 0.25)"
                          : "1px solid rgba(182, 20, 20, 0.25)",
                      color: statusBanner.type === "success" ? "#166534" : "#991b1b",
                      fontWeight: "600",
                      fontSize: "0.92rem",
                    }}
                  >
                    {statusBanner.type === "success" ? (
                      <FaCheckCircle size={18} style={{ flexShrink: 0 }} />
                    ) : (
                      <FaExclamationTriangle size={18} style={{ flexShrink: 0 }} />
                    )}
                    <span>{statusBanner.text}</span>
                  </div>
                )}

                <Row>
                  <Col md={6} xs={12}>
                    <FormGroup>
                      <Label
                        for="name"
                        style={{ fontSize: "0.9rem", fontWeight: "600", color: "#334155" }}
                      >
                        Full Name <span className="text-danger">*</span>
                      </Label>
                      <Input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="John Doe"
                        className="py-2 px-3"
                        style={{ borderRadius: "10px", borderColor: "#cbd5e1" }}
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>
                  </Col>
                  <Col md={6} xs={12}>
                    <FormGroup>
                      <Label
                        for="phone"
                        style={{ fontSize: "0.9rem", fontWeight: "600", color: "#334155" }}
                      >
                        Phone Number <span className="text-danger">*</span>
                      </Label>
                      <Input
                        type="tel"
                        name="phone"
                        id="phone"
                        placeholder="(416) 123-4567"
                        className="py-2 px-3"
                        style={{ borderRadius: "10px", borderColor: "#cbd5e1" }}
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>
                  </Col>
                </Row>

                <Row>
                  <Col md={6} xs={12}>
                    <FormGroup>
                      <Label
                        for="email"
                        style={{ fontSize: "0.9rem", fontWeight: "600", color: "#334155" }}
                      >
                        Email Address <span className="text-danger">*</span>
                      </Label>
                      <Input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="john@example.com"
                        className="py-2 px-3"
                        style={{ borderRadius: "10px", borderColor: "#cbd5e1" }}
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>
                  </Col>
                  <Col md={6} xs={12}>
                    <FormGroup>
                      <Label
                        for="address"
                        style={{ fontSize: "0.9rem", fontWeight: "600", color: "#334155" }}
                      >
                        Service Address / Location{" "}
                        <span className="text-danger">*</span>
                      </Label>
                      <Input
                        type="text"
                        name="address"
                        id="address"
                        placeholder="Street, City, Postal Code"
                        className="py-2 px-3"
                        style={{ borderRadius: "10px", borderColor: "#cbd5e1" }}
                        value={formData.address}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>
                  </Col>
                </Row>

                <Row>
                  <Col md={12}>
                    <FormGroup>
                      <div className="d-flex flex-wrap align-items-center justify-content-between mb-1" style={{ gap: "8px" }}>
                        <Label
                          for="description"
                          className="mb-0"
                          style={{ fontSize: "0.9rem", fontWeight: "600", color: "#334155" }}
                        >
                          Project Details &amp; Description{" "}
                          <span className="text-danger">*</span>
                        </Label>

                        {draftMeta && (
                          <span
                            className="d-inline-flex align-items-center px-3 py-1"
                            style={{
                              gap: "6px",
                              borderRadius: "999px",
                              backgroundColor: "rgba(0, 8, 76, 0.07)",
                              color: "#00084c",
                              fontSize: "0.76rem",
                              fontWeight: "700",
                            }}
                          >
                            {draftMeta.aiSource === "gemini" ? (
                              <FaMagic size={11} style={{ color: "#b61414" }} />
                            ) : (
                              <FaEdit size={11} style={{ color: "#b61414" }} />
                            )}
                            <span>
                              {draftMeta.aiSource === "gemini"
                                ? "AI-Drafted Query • Edit freely before submitting"
                                : "Drafted from your selections • Edit freely before submitting"}
                            </span>
                          </span>
                        )}
                      </div>

                      <Input
                        style={{
                          minHeight: "145px",
                          borderRadius: "12px",
                          borderColor: draftMeta ? "#00084c" : "#cbd5e1",
                          lineHeight: "1.6",
                        }}
                        type="textarea"
                        name="description"
                        id="description"
                        placeholder="Describe the service or repair needed (e.g., deck restoration, smart lock installation, TV wall mounting)..."
                        className="p-3"
                        value={formData.description}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>
                  </Col>
                </Row>

                <Row>
                  <Col md={12}>
                    <FormGroup>
                      <Label
                        for="image"
                        style={{ fontSize: "0.9rem", fontWeight: "600", color: "#334155" }}
                      >
                        Attach Photo (Optional)
                      </Label>
                      <div
                        className="p-3 text-center"
                        style={{
                          border: "2px dashed #cbd5e1",
                          borderRadius: "12px",
                          backgroundColor: "#f8fafc",
                        }}
                      >
                        <Input
                          type="file"
                          name="image"
                          id="image"
                          onChange={handleImageChange}
                          accept="image/*"
                          className="form-control mb-2"
                          style={{ borderRadius: "8px" }}
                        />
                        <small className="text-muted">
                          Upload clear pictures of the area to help us provide an
                          accurate CAD estimate.
                        </small>
                      </div>
                    </FormGroup>
                  </Col>
                </Row>

                {imagePreview && (
                  <Row className="mb-4">
                    <Col md={12} className="text-center">
                      <div
                        className="p-2 d-inline-block bg-light"
                        style={{
                          borderRadius: "12px",
                          border: "1px solid #e2e8f0",
                        }}
                      >
                        <img
                          src={imagePreview}
                          alt="Preview"
                          style={{
                            maxHeight: "220px",
                            maxWidth: "100%",
                            objectFit: "contain",
                            borderRadius: "8px",
                          }}
                        />
                        <div className="mt-1">
                          <small className="text-success" style={{ fontWeight: "600" }}>
                            Photo Attached
                          </small>
                        </div>
                      </div>
                    </Col>
                  </Row>
                )}

                {isSubmitting && (
                  <div
                    className="alert alert-info py-2 px-3 text-center my-3"
                    style={{ borderRadius: "10px" }}
                  >
                    Submitting your request...{" "}
                    {uploadProgress > 0 ? `${uploadProgress}%` : "Processing"}
                  </div>
                )}

                <div className="mt-4 pt-2 text-center text-md-left">
                  <button
                    type="submit"
                    className="px-5 py-2"
                    style={{
                      border: "none",
                      borderRadius: "999px",
                      background: "linear-gradient(135deg, #00084c 0%, #16237a 100%)",
                      color: "#ffffff",
                      fontWeight: "700",
                      fontSize: "0.98rem",
                      opacity: isSubmitting ? 0.65 : 1,
                      cursor: isSubmitting ? "not-allowed" : "pointer",
                      width: "100%",
                      maxWidth: "280px",
                      boxShadow: "0 10px 24px rgba(0, 8, 76, 0.22)",
                    }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Send Request"}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </Form>
        </div>
      </Container>

      {/* Contact Info Feature Section */}
      <div style={{ backgroundColor: "#00084c", color: "white" }} className="py-5">
        <Container style={{ maxWidth: "88%" }}>
          <Row className="align-items-center">
            <Col
              lg={6}
              md={12}
              className="d-flex justify-content-center align-items-center mb-4 mb-lg-0"
            >
              <div
                style={{
                  width: "100%",
                  maxHeight: "360px",
                  overflow: "hidden",
                  borderRadius: "18px",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
                }}
              >
                <CardImg
                  src={contact}
                  alt="Galaxy Home Solutions Team"
                  style={{
                    objectFit: "cover",
                    width: "100%",
                    height: "100%",
                  }}
                />
              </div>
            </Col>
            <Col lg={6} md={12}>
              <div className="pl-lg-4">
                <h3 style={{ fontWeight: "800", color: "#ffffff" }} className="mb-3">
                  Need Immediate Assistance?
                </h3>
                <p
                  className="text-light"
                  style={{
                    opacity: 0.9,
                    lineHeight: "1.7",
                    fontSize: "0.98rem",
                  }}
                >
                  Have an urgent question, need a quote right away, or prefer
                  speaking directly with our craftsman? We take pride in rapid
                  responses, clear transparent communication, and dependable
                  service across the Greater Toronto Area.
                </p>
                <div className="mt-4 pt-2 d-flex flex-column" style={{ gap: "12px" }}>
                  <a
                    href="tel:6479163225"
                    style={{ color: "white", textDecoration: "none", gap: "14px" }}
                    className="d-flex align-items-center p-2 rounded"
                  >
                    <div
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        backgroundColor: "#b61414",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <FaPhone size={18} />
                    </div>
                    <div>
                      <div className="small text-light" style={{ opacity: 0.8 }}>
                        Call or Text
                      </div>
                      <div style={{ fontWeight: "700", fontSize: "1rem" }}>
                        647-916-3225
                      </div>
                    </div>
                  </a>

                  <a
                    href="mailto:solutionsgalaxyhome@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "white", textDecoration: "none", gap: "14px" }}
                    className="d-flex align-items-center p-2 rounded"
                  >
                    <div
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        backgroundColor: "#b61414",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <FaEnvelope size={18} />
                    </div>
                    <div>
                      <div className="small text-light" style={{ opacity: 0.8 }}>
                        Email Inquiry
                      </div>
                      <div style={{ fontWeight: "700", fontSize: "1rem" }} className="text-break">
                        solutionsgalaxyhome@gmail.com
                      </div>
                    </div>
                  </a>

                  <div className="d-flex align-items-center p-2 rounded" style={{ gap: "14px" }}>
                    <div
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        backgroundColor: "rgba(255, 255, 255, 0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <FaMapMarkerAlt size={18} className="text-light" />
                    </div>
                    <div>
                      <div className="small text-light" style={{ opacity: 0.8 }}>
                        Service Area
                      </div>
                      <div style={{ fontWeight: "700", fontSize: "1rem" }}>
                        Scarborough, Toronto &amp; GTA (7 Days a Week)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </motion.div>
  );
};

export default AppointmentForm;
