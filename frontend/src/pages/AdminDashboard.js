import React, { useState, useEffect } from 'react';
import { adminService } from '../services/api';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import '../styles/AdminDashboard.css';

ChartJS.register(ArcElement, Tooltip, Legend);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const response = await adminService.getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (!stats) return <div>Error loading dashboard</div>;

  const chartData = {
    labels: ['Available', 'Borrowed', 'Reserved'],
    datasets: [
      {
        data: [
          stats.stats.availableBooks,
          stats.stats.totalBorrowed,
          stats.stats.totalReserved,
        ],
        backgroundColor: ['#4CAF50', '#FF9800', '#F44336'],
      },
    ],
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-value">{stats.stats.totalUsers}</p>
        </div>
        <div className="stat-card">
          <h3>Total Books</h3>
          <p className="stat-value">{stats.stats.totalBooks}</p>
        </div>
        <div className="stat-card">
          <h3>Borrowed</h3>
          <p className="stat-value">{stats.stats.totalBorrowed}</p>
        </div>
        <div className="stat-card">
          <h3>Reserved</h3>
          <p className="stat-value">{stats.stats.totalReserved}</p>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="chart-container">
          <h2>Book Status Distribution</h2>
          <Pie data={chartData} />
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Most Borrowed Books</h2>
        <div className="books-list">
          {stats.mostBorrowedBooks.slice(0, 10).map((book, index) => (
            <div key={book._id} className="book-item">
              <span className="rank">{index + 1}</span>
              <span className="title">{book.title}</span>
              <span className="count">{book.borrowCount} times</span>
            </div>
          ))}
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Activities</h2>
        <div className="activities-list">
          {stats.recentActivities.slice(0, 10).map((activity) => (
            <div key={activity._id} className="activity-item">
              <span className="action">{activity.action}</span>
              <span className="user">{activity.user?.name}</span>
              <span className="time">
                {new Date(activity.createdAt).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
