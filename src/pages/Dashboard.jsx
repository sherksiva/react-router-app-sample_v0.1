import { Link, Outlet } from 'react-router-dom'
import './Pages.css'

export default function Dashboard() {
  return (
    <div className="page-container">
      <div className="dashboard-layout">
        <aside className="sidebar">
          <h3>Dashboard Menu</h3>
          <nav className="sidebar-nav">
            <Link to="/dashboard" className="sidebar-link">
              📊 Overview
            </Link>
            <Link to="/dashboard/profile" className="sidebar-link">
              👤 Profile
            </Link>
            <Link to="/dashboard/settings" className="sidebar-link">
              ⚙️ Settings
            </Link>
          </nav>
        </aside>
        
        <div className="dashboard-content">
          <h1>Dashboard</h1>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
