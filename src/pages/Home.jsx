import Navbar from "../components/Navbar";
import { useAuth } from "../Context/AuthContext";
import "../styles/auth.css";
import { useState, useEffect } from "react";

const Home = () => {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState("");  

    useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  return (
    <div className="home-wrapper">
      <Navbar />

      <div className="home-container">
        {/* Hero Section */}
        <div className="home-hero">
          <div className="hero-content">
            <div className="greeting-badge">
              <span className="greeting-icon">✨</span>
              {greeting}
            </div>
            <h1 className="hero-title">
              Welcome back, <span className="gradient-text">{user?.displayName?.split(' ')[0] || "User"}</span>
            </h1>
            <p className="hero-subtitle">
              Your secure dashboard is ready. Manage your account and monitor your activity.
            </p>
          </div>
          <div className="hero-stats">
            <div className="stat-chip">
              <span className="stat-dot"></span>
              Active Session
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📧</div>
            <div className="stat-details">
              <span className="stat-label">Email Status</span>
              <span className="stat-value">{user?.emailVerified ? "Verified" : "Pending"}</span>
            </div>
            <div className={`status-badge ${user?.emailVerified ? 'verified' : 'pending'}`}>
              {user?.emailVerified ? '✓' : '!'}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🆔</div>
            <div className="stat-details">
              <span className="stat-label">Account Type</span>
              <span className="stat-value">
                {user?.providerData?.[0]?.providerId === 'password' ? 'Email' : 'Social'}
              </span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-details">
              <span className="stat-label">Member Since</span>
              <span className="stat-value">
                {user?.metadata?.creationTime 
                  ? new Date(user.metadata.creationTime).toLocaleDateString('en-US', { 
                      month: 'short', 
                      year: 'numeric' 
                    })
                  : 'Recent'
                }
              </span>
            </div>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="dashboard-grid">
          {/* Profile Card - Redesigned */}
          <div className="profile-card-modern">
            <div className="profile-card-header">
              <div className="profile-avatar-large">
                {user?.displayName?.charAt(0) || user?.email?.charAt(0) || "U"}
              </div>
              <div className="profile-status">
                <span className="status-indicator"></span>
                Active
              </div>
            </div>
            
            <div className="profile-card-body">
              <h3 className="profile-name">{user?.displayName || "User"}</h3>
              <p className="profile-email">{user?.email}</p>
              
              <div className="profile-meta">
                <div className="meta-item">
                  <span className="meta-icon">🔒</span>
                  <span className="meta-text">Secure Login</span>
                </div>
                <div className="meta-item">
                  <span className="meta-icon">🛡️</span>
                  <span className="meta-text">2FA Available</span>
                </div>
              </div>
            </div>

            <div className="profile-card-footer">
              <button className="profile-action-btn">Manage Profile</button>
              <button className="profile-action-btn secondary">Settings</button>
            </div>
          </div>

          {/* Info Card - Redesigned */}
          <div className="info-card-modern">
            <div className="info-card-header">
              <h4>Account Details</h4>
              <span className="info-badge">Active</span>
            </div>

            <div className="info-list">
              <div className="info-row">
                <div className="info-row-left">
                  <span className="info-icon">📧</span>
                  <div className="info-row-content">
                    <span className="info-row-label">Email Address</span>
                    <span className="info-row-value">{user?.email}</span>
                  </div>
                </div>
                <span className="info-row-badge">primary</span>
              </div>

              <div className="info-row">
                <div className="info-row-left">
                  <span className="info-icon">🆔</span>
                  <div className="info-row-content">
                    <span className="info-row-label">User ID</span>
                    <span className="info-row-value mono">{user?.uid.substring(0, 12)}...</span>
                  </div>
                </div>
                <button className="copy-btn" title="Copy User ID">📋</button>
              </div>

              <div className="info-row">
                <div className="info-row-left">
                  <span className="info-icon">✅</span>
                  <div className="info-row-content">
                    <span className="info-row-label">Email Verification</span>
                    <span className="info-row-value">
                      {user?.emailVerified ? "Verified" : "Not Verified"}
                    </span>
                  </div>
                </div>
                {!user?.emailVerified && (
                  <button className="verify-btn">Verify</button>
                )}
              </div>

              <div className="info-row">
                <div className="info-row-left">
                  <span className="info-icon">📱</span>
                  <div className="info-row-content">
                    <span className="info-row-label">Last Login</span>
                    <span className="info-row-value">
                      {user?.metadata?.lastSignInTime
                        ? new Date(user.metadata.lastSignInTime).toLocaleString('en-US', {
                            hour: 'numeric',
                            minute: 'numeric',
                            hour12: true,
                            month: 'short',
                            day: 'numeric'
                          })
                        : 'Just now'
                      }
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="info-card-footer">
              <div className="security-score">
                <div className="score-label">Security Score</div>
                <div className="score-bar">
                  <div className="score-fill" style={{ width: user?.emailVerified ? '80%' : '50%' }}></div>
                </div>
                <span className="score-value">{user?.emailVerified ? '80%' : '50%'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="activity-section">
          <h4 className="activity-title">Recent Activity</h4>
          <div className="activity-grid">
            <div className="activity-card">
              <div className="activity-icon">🔑</div>
              <div className="activity-details">
                <span className="activity-action">Login successful</span>
                <span className="activity-time">Just now</span>
              </div>
            </div>
            <div className="activity-card">
              <div className="activity-icon">👤</div>
              <div className="activity-details">
                <span className="activity-action">Profile updated</span>
                <span className="activity-time">2 days ago</span>
              </div>
            </div>
            <div className="activity-card">
              <div className="activity-icon">🔒</div>
              <div className="activity-details">
                <span className="activity-action">Security check passed</span>
                <span className="activity-time">1 week ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;