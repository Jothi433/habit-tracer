import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./UserRegistrationPage.css";

function UserRegistrationPage() {
  const [formData, setFormData] = useState({
    name: "",   // backend expects "name"
    email: "",
    passwordHash: "", // backend expects "passwordHash"
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          passwordHash: formData.passwordHash,
        }),
      });

      if (res.ok) {
        alert("Registration Successful!");
        navigate("/login");
      } else {
        const errorData = await res.text();
        alert("Registration failed: " + errorData);
      }
    } catch (err) {
      console.error("Network error:", err);
      alert("Network error. Please check if the server is running.");
    }
  };

  return (
    <div className="register-wrapper">
      {/* Left side - image wallpaper */}
      <div className="register-left">
        <div className="overlay-text">
          <h1>✨ Habit Tracker</h1>
          <p>Stay consistent, track progress & achieve your goals 🚀</p>
        </div>
      </div>

      {/* Right side - glassy form */}
      <div className="register-right">
        <div className="register-card">
          <h2>Create Account</h2>
          <p className="subtitle">Start your journey of better habits</p>

          <form onSubmit={handleSubmit} className="register-form">
            <label htmlFor="name">Username</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter Username"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="passwordHash">Password</label>
            <input
              type="password"
              id="passwordHash"
              name="passwordHash"
              placeholder="Enter Password"
              value={formData.passwordHash}
              onChange={handleChange}
              required
            />

            <button type="submit">Register</button>
          </form>

          <p className="switch-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserRegistrationPage;
