import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HabitList.css";

const HabitList = () => {
  const navigate = useNavigate();
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        navigate('/login');
        return;
      }

      const response = await fetch(`http://localhost:8080/api/habits/user/${user.id}`);
      if (response.ok) {
        const data = await response.json();
        setHabits(data);
      }
    } catch (error) {
      console.error('Error fetching habits:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="habit-list-container">
      <h2>Your Habits</h2>
      <div className="navigation-buttons">
        <button onClick={() => navigate("/new-habit")}>Add New Habit</button>
        <button onClick={() => navigate("/analytics")}>Analytics Dashboard</button>
        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
      </div>
       <br></br>
      <button onClick={() => navigate(-1)} style={{marginBottom: '20px'}}>← Back</button>

      {habits.length === 0 ? (
        <p>No habits found. Create your first habit!</p>
      ) : (
        <table className="habit-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Frequency</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {habits.map(habit => (
              <tr key={habit.id}>
                <td>{habit.title}</td>
                <td>{habit.category}</td>
                <td>{habit.frequency}</td>
                <td>{habit.status}</td>
                <td>
                  <button onClick={() => navigate(`/new-habit?id=${habit.id}`)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default HabitList;
