import React from "react";
import { useNavigate } from "react-router-dom";
import "./AnalyticsDashboard.css";

const AnalyticsDashboard = () => {
  const navigate = useNavigate();
  // Placeholder data
  const weeklyProgress = [3, 5, 4, 6, 7, 5, 6];

  return (
    <div className="analytics-container">
      

      <section className="charts-section">
        <div className="chart-card">
          <h3>Weekly Progress</h3>
          <p>Chart placeholder (Line chart of completed habits)</p>
        </div>
        <div className="chart-card">
          <h3>Category Distribution</h3>
          <p>Chart placeholder (Pie chart of habits by category)</p>
        </div>
        <div className="chart-card">
          <h3>Streak Analysis</h3>
          <p>Current streak: 5 days</p>
        </div>
      </section>

      <section className="analytics-actions">
        <button onClick={() => alert("Filter by date")}>Filter</button>
        <button onClick={() => alert("Export data")}>Export Data</button>
      </section><br></br>
      <button onClick={() => navigate(-1)} style={{marginBottom: '20px'}}>← Back</button>
      <h2>Analytics Dashboard</h2>
    </div>
  );
};

export default AnalyticsDashboard;
