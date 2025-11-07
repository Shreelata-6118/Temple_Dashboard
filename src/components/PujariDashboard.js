
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/PujariDashboard.css";

const PujariDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("pujariToken");
    if (!token) {
      navigate("/"); // redirect to login if not logged in
      return;
    }

    const fetchDashboardData = async () => {
      try {
        const response = await fetch("https://live.devalayas.com/api/v1/pujari/dashboard/", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
        });

        if (!response.ok) throw new Error("Failed to fetch dashboard");
        const data = await response.json();
        setDashboardData(data);
      } catch (error) {
        console.error(error);
        setError("Error loading dashboard");
      }
    };

    fetchDashboardData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("pujariToken");
    navigate("/");
  };

  if (error) return <div className="error-text">{error}</div>;
  if (!dashboardData) return <div className="loading-text">Loading dashboard...</div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2 className="dashboard-title">Pujari Dashboard</h2>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      <div className="dashboard-cards">
        <div className="card card-total">
          <h3>Total Pooja Requests</h3>
          <p>{dashboardData.pooja_requests?.total || 0}</p>
        </div>
        <div className="card card-pending">
          <h3>Pending Requests</h3>
          <p>{dashboardData.pooja_requests?.pending || 0}</p>
        </div>
        <div className="card card-processing">
          <h3>Accepted Requests</h3>
          <p>{dashboardData.pooja_requests?.accepted || 0}</p>
        </div>
        <div className="card card-prasadam">
          <h3>Total Prasadam</h3>
          <p>{dashboardData.total_prasadam || 0}</p>
        </div>
        <div className="card card-amount">
          <h3>Total Amount Transferred</h3>
          <p>₹{dashboardData.total_amount || 0}</p>
        </div>
      </div>
    </div>
  );
};

export default PujariDashboard;
