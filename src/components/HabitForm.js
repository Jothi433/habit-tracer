import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./HabitForm.css";

const HabitForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const habitId = new URLSearchParams(location.search).get("id");

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    frequency: "DAILY",
    priority: "Medium",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        navigate('/login');
        return;
      }

      const response = await fetch(`http://localhost:8080/api/habits/user/${user.id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        navigate("/habits");
      } else {
        alert('Failed to create habit');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error creating habit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="habit-form-container">
      <h2>{habitId ? "Edit Habit" : "Add New Habit"}</h2>
      
      <form onSubmit={handleSubmit}>
        <label>Habit Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter habit title"
          required
        />

        <label>Category</label>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Enter category (e.g., Health, Personal)"
          required
        />

        <label>Frequency</label>
        <select name="frequency" value={formData.frequency} onChange={handleChange}>
          <option value="DAILY">Daily</option>
          <option value="WEEKLY">Weekly</option>
          <option value="MONTHLY">Monthly</option>
        </select>

        <label>Priority</label>
        <select name="priority" value={formData.priority} onChange={handleChange}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <div className="form-buttons">
          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : (habitId ? "Update Habit" : "Add Habit")}
          </button>
          <button type="button" className="back-button" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      </form>
    </div>
  );
};

export default HabitForm;
