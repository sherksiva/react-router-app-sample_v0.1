import './DashboardPages.css'

export default function Profile() {
  return (
    <div className="dashboard-page">
      <h2>👤 User Profile</h2>
      <div className="profile-card">
        <div className="profile-header">
          <img 
            src="https://via.placeholder.com/100" 
            alt="User Avatar" 
            className="avatar"
          />
          <div className="profile-info">
            <h3>John Doe</h3>
            <p>john.doe@example.com</p>
          </div>
        </div>
        
        <div className="profile-details">
          <div className="detail-item">
            <label>Location:</label>
            <span>San Francisco, CA</span>
          </div>
          <div className="detail-item">
            <label>Member Since:</label>
            <span>January 2024</span>
          </div>
          <div className="detail-item">
            <label>Role:</label>
            <span>Developer</span>
          </div>
          <div className="detail-item">
            <label>Status:</label>
            <span className="status-active">Active</span>
          </div>
        </div>

        <div className="profile-actions">
          <button className="btn btn-primary">Edit Profile</button>
          <button className="btn btn-secondary">Download Resume</button>
        </div>
      </div>
    </div>
  )
}
