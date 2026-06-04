import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    aadhaar: "",
    mobile: "",
    email: "",
    address: "",
  });

  // Controlled Component
  function handleChange(e) {
    const { name, value } = e.target;

    // Allow only digits for Aadhaar and Mobile
    if (name === "aadhaar" && !/^\d*$/.test(value)) return;
    if (name === "mobile" && !/^\d*$/.test(value)) return;

    setForm({
      ...form,
      [name]: value,
    });
  }

  // Form Submit with Validation
  function handleSubmit(e) {
    e.preventDefault();

    let errors = [];

    // Name Validation
    if (form.name.trim().length < 3) {
      errors.push("❌ Name must contain at least 3 characters.");
    }

    // DOB Validation (18+)
    if (!form.dob) {
      errors.push("❌ Date of Birth is required.");
    } else {
      const birthDate = new Date(form.dob);
      const today = new Date();

      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();

      if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ) {
        age--;
      }

      if (age < 18) {
        errors.push("❌ Voter must be at least 18 years old.");
      }
    }

    // Gender Validation
    if (form.gender === "") {
      errors.push("❌ Please select a gender.");
    }

    // Aadhaar Validation
    if (!/^\d{12}$/.test(form.aadhaar)) {
      errors.push("❌ Aadhaar Number must be exactly 12 digits.");
    }

    // Mobile Validation
    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      errors.push(
        "❌ Mobile Number must be 10 digits and start with 6, 7, 8, or 9."
      );
    }

    // Email Validation
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      errors.push("❌ Please enter a valid Email Address.");
    }

    // Address Validation
    if (form.address.trim().length < 10) {
      errors.push("❌ Address must contain at least 10 characters.");
    }

    // Show Errors
    if (errors.length > 0) {
      alert(errors.join("\n"));
      return;
    }

    // Success Alert
    alert(
      `✅ Voter Registration Successful!

Name: ${form.name}
DOB: ${form.dob}
Gender: ${form.gender}
Aadhaar: ${form.aadhaar}
Mobile: ${form.mobile}
Email: ${form.email}
Address: ${form.address}`
    );

    // Reset Form
    setForm({
      name: "",
      dob: "",
      gender: "",
      aadhaar: "",
      mobile: "",
      email: "",
      address: "",
    });
  }

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "5px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "15px",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "700px",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#4f46e5",
            marginBottom: "10px",
          }}
        >
          🗳️ Voter Registration Form
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "25px",
          }}
        >
          React Forms and Controlled Components Demo
        </p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            style={inputStyle}
          />

          <label>Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
            style={inputStyle}
          />

          <label>Gender</label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <label>Aadhaar Number</label>
          <input
            type="text"
            name="aadhaar"
            value={form.aadhaar}
            onChange={handleChange}
            maxLength="12"
            placeholder="Enter 12 digit Aadhaar Number"
            style={inputStyle}
          />

          <label>Mobile Number</label>
          <input
            type="text"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            maxLength="10"
            placeholder="Enter 10 digit Mobile Number"
            style={inputStyle}
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter Email Address"
            style={inputStyle}
          />

          <label>Residential Address</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            rows="4"
            placeholder="Enter Complete Address"
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#4f46e5",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Register Voter
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;