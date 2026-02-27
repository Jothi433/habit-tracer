import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./HabitLogForm.css";

const HabitLogForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const habitId = new URLSearchParams(location.search).get("id"); // For edit

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    frequency: "Daily",
    priority: "Medium",
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(habitId ? "Habit Updated!" : "New Habit Added!");
    navigate("/habits");
  };

  return (
    <div className="habit-form-container">
      <h2>{habitId ? "Edit Habit" : "Add New Habit"}</h2>
      <form onSubmit={handleSubmit}>
        <label>Habit Name</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />

        <label>Category</label>
        <input type="text" name="category" value={formData.category} onChange={handleChange} required />

        <label>Frequency</label>
        <select name="frequency" value={formData.frequency} onChange={handleChange}>
          <option>Daily</option>
          <option>Weekly</option>
          <option>Monthly</option>
        </select>

        <label>Priority</label>
        <select name="priority" value={formData.priority} onChange={handleChange}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button type="submit">{habitId ? "Update Habit" : "Add Habit"}</button>
      </form>
    </div>
  );
};

export default HabitLogForm;
