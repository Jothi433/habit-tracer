import React from "react";
import { useNavigate } from "react-router-dom";
import "./UserDashboard.css";

const UserDashboard = () => {
  const navigate = useNavigate();
const user = JSON.parse(localStorage.getItem("user"));
  // Dummy data
  const totalHabits = 10;
  const completedHabits = 6;
  const pendingHabits = totalHabits - completedHabits;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
       <h1>Welcome back, <b>{user?.email || "Demo User"}</b>!</h1>

        <p>Track and improve your habits with your personalized dashboard</p>
      </header>

      <section className="dashboard-summary">
        <div className="summary-card">
          <h3>Total Habits</h3>
          <p>{totalHabits}</p>
        </div>
        <div className="summary-card">
          <h3>Completed</h3>
          <p>{completedHabits}</p>
        </div>
        <div className="summary-card">
          <h3>Pending</h3>
          <p>{pendingHabits}</p>
        </div>
      </section>

      <section className="dashboard-actions">
        <button onClick={() => navigate("/new-habit")}>Add New Habit</button>
        <button onClick={() => navigate("/analytics")}>View Analytics</button>
        <button onClick={() => navigate("/habits")}>View Habit List</button>
      </section>
      <br></br>
      <br></br>
            <button onClick={() => {
        localStorage.removeItem("user");
        navigate("/login");
      }}>Logout</button>

    </div>
  );
};

export default UserDashboard;
