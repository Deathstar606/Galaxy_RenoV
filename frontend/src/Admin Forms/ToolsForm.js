import React, { useState } from "react";
import { Form, FormGroup, Label, Input, Row, Col } from "reactstrap";
import { FaPlus, FaTimes, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import axios from "axios";
import { baseUrl } from "../shared/baseurl";

const uploadToolImageToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "galaxyReno_up");
  formData.append("folder", "galaxyReno/tools");

  const response = await fetch(
    "https://api.cloudinary.com/v1_1/drliblpx7/image/upload",
    {
      method: "POST",
      body: formData,
    }
  );
  const data = await response.json();
  return data.secure_url || null;
};

const PRICE_TIERS = ["4 Hours (CAD)", "1 Day (CAD)", "1 Week (CAD)", "4 Weeks (CAD)"];

const ToolsForm = ({ onCreated }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    prices: ["", "", "", ""],
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePriceChange = (index, value) => {
    const updated = [...formData.prices];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, prices: updated }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      let imageUrl = null;
      if (image) {
        imageUrl = await uploadToolImageToCloudinary(image);
      }
      if (!imageUrl) {
        throw new Error("Please select a valid tool image to upload.");
      }

      const token = localStorage.getItem("token");
      await axios.post(
        `${baseUrl}tools`,
        {
          name: formData.name.trim(),
          description: formData.description.trim(),
          prices: formData.prices.map((p) => Number(p)),
          image: imageUrl,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFeedback({ type: "success", text: "Tool rental added successfully!" });
      setFormData({ name: "", description: "", prices: ["", "", "", ""] });
      setImage(null);
      if (onCreated) onCreated();
    } catch (error) {
      console.error("ToolsForm submit error:", error);
      setFeedback({
        type: "error",
        text: error.response?.data?.message || error.message || "Failed to add tool.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-4">
      <button
        type="button"
        onClick={() => {
          setShowForm((prev) => !prev);
          setFeedback(null);
        }}
        className="d-inline-flex align-items-center px-4 py-2"
        style={{
          gap: "8px",
          border: "none",
          borderRadius: "999px",
          background: showForm
            ? "#475569"
            : "linear-gradient(135deg, #00084c 0%, #16237a 100%)",
          color: "#ffffff",
          fontWeight: "700",
          fontSize: "0.9rem",
          cursor: "pointer",
          boxShadow: "0 8px 20px rgba(0, 8, 76, 0.18)",
        }}
      >
        {showForm ? <FaTimes size={13} /> : <FaPlus size={13} />}
        <span>{showForm ? "Cancel" : "Add New Rental Tool"}</span>
      </button>

      {showForm && (
        <div
          className="mt-3 p-4 bg-white"
          style={{
            borderRadius: "18px",
            border: "1px solid rgba(0, 8, 76, 0.12)",
            boxShadow: "0 12px 30px rgba(0, 8, 76, 0.08)",
          }}
        >
          <h5 style={{ fontWeight: "800", color: "#00084c" }} className="mb-3">
            Add Tool to Rental Catalog
          </h5>

          {feedback && (
            <div
              className="d-flex align-items-center p-3 mb-3"
              style={{
                gap: "10px",
                borderRadius: "12px",
                backgroundColor:
                  feedback.type === "success"
                    ? "rgba(21, 128, 61, 0.08)"
                    : "rgba(182, 20, 20, 0.08)",
                color: feedback.type === "success" ? "#166534" : "#991b1b",
                fontWeight: "600",
                fontSize: "0.88rem",
              }}
            >
              {feedback.type === "success" ? <FaCheckCircle /> : <FaExclamationTriangle />}
              <span>{feedback.text}</span>
            </div>
          )}

          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label for="tool-name" style={{ fontWeight: "600", color: "#334155", fontSize: "0.88rem" }}>
                Tool Name
              </Label>
              <Input
                type="text"
                name="name"
                id="tool-name"
                placeholder="e.g. Heavy-Duty Tile Cutter"
                style={{ borderRadius: "10px", borderColor: "#cbd5e1" }}
                value={formData.name}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="tool-desc" style={{ fontWeight: "600", color: "#334155", fontSize: "0.88rem" }}>
                Description
              </Label>
              <Input
                type="textarea"
                name="description"
                id="tool-desc"
                placeholder="Tool specs, ideal projects, included accessories..."
                style={{ borderRadius: "10px", borderColor: "#cbd5e1", minHeight: "85px" }}
                value={formData.description}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label style={{ fontWeight: "600", color: "#334155", fontSize: "0.88rem" }}>
                Rental Pricing Tiers (CAD $)
              </Label>
              <Row>
                {PRICE_TIERS.map((label, idx) => (
                  <Col sm={6} md={3} xs={6} key={label} className="mb-2">
                    <Input
                      type="number"
                      min="1"
                      placeholder={label}
                      style={{ borderRadius: "10px", borderColor: "#cbd5e1" }}
                      value={formData.prices[idx]}
                      onChange={(e) => handlePriceChange(idx, e.target.value)}
                      required
                    />
                  </Col>
                ))}
              </Row>
            </FormGroup>

            <FormGroup>
              <Label for="tool-img" style={{ fontWeight: "600", color: "#334155", fontSize: "0.88rem" }}>
                Tool Image (Uploaded to Cloudinary)
              </Label>
              <Input
                type="file"
                id="tool-img"
                onChange={(e) => setImage(e.target.files?.[0] || null)}
                accept="image/*"
                required
              />
            </FormGroup>

            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2"
              style={{
                border: "none",
                borderRadius: "999px",
                backgroundColor: "#b61414",
                color: "#ffffff",
                fontWeight: "700",
                fontSize: "0.9rem",
                cursor: loading ? "wait" : "pointer",
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? "Uploading & Saving..." : "Save Rental Tool"}
            </button>
          </Form>
        </div>
      )}
    </div>
  );
};

export default ToolsForm;
