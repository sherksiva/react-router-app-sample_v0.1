import { Link } from 'react-router-dom'
import './Pages.css'

export default function Home() {
  return (
    <div className="page-container">
      <div className="page-content">
        <h1>Welcome to Nested Router App 🚀</h1>
        <p>
          This application demonstrates nested routing with React Router v6.
        </p>
        
        <div className="feature-grid">
          <div className="feature-card">
            <h2>📍 Nested Routes</h2>
            <p>
              Navigate through parent and child routes seamlessly with React Router.
            </p>
            <Link to="/dashboard" className="btn">
              Explore Dashboard
            </Link>
          </div>

          <div className="feature-card">
            <h2>🎯 Dashboard with Sub-routes</h2>
            <p>
              The Dashboard has nested routes: Profile and Settings under it.
            </p>
            <Link to="/dashboard/profile" className="btn">
              View Profile
            </Link>
          </div>

          <div className="feature-card">
            <h2>📚 Learn More</h2>
            <p>
              Discover the power of nested routing and dynamic navigation.
            </p>
            <Link to="/about" className="btn">
              About This App
            </Link>
          </div>
        </div>

        <div className="info-section">
          <h3>Getting Started:</h3>
          <ul>
            <li>Click "Dashboard" in the navigation to see nested routes in action</li>
            <li>Navigate to Dashboard → Profile and Dashboard → Settings</li>
            <li>Check the URL bar to see how nested routes work</li>
            <li>Use the back button to navigate through route history</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
