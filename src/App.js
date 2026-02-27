// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import LoginPage from "./components/LoginPage";
// import UserRegistrationPage from "./components/UserRegistrationPage";
// import UserDashboard from "./components/UserDashboard";
// import HabitList from "./components/HabitList";
// import HabitForm from "./components/HabitForm";
// import AnalyticsDashboard from "./components/AnalyticsDashboard";

// function App() {
//   return (
//     <Router>
//       <div className="App">
//         <h1>Habit Tracker</h1>

//         <Routes>
//           <Route path="/" element={<LoginPage />} />
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/register" element={<UserRegistrationPage />} />
//           <Route path="/dashboard" element={<UserDashboard />} />
//           <Route path="/habits" element={<HabitList />} />
//           <Route path="/new-habit" element={<HabitForm />} />
//           <Route path="/analytics" element={<AnalyticsDashboard />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;
import React from "react";
import { Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";

import LoginPage from "./components/LoginPage";
import UserRegistrationPage from "./components/UserRegistrationPage";
import UserDashboard from "./components/UserDashboard";
import HabitList from "./components/HabitList";
import HabitForm from "./components/HabitForm";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
const PrivateRoute = ({ children }) => {
  const user = localStorage.getItem("user");
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <div className="App">
     

      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<UserRegistrationPage />} />
        <Route path="/dashboard" element={<PrivateRoute><UserDashboard /></PrivateRoute>} />
        <Route path="/habits" element={<HabitList />} />
        <Route path="/new-habit" element={<HabitForm />} />
        <Route path="/analytics" element={<AnalyticsDashboard />} />
      </Routes>
    </div>
  );
}

export default App;
