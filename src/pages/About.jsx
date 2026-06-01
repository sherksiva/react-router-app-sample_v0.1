import { Link } from 'react-router-dom'
import './Pages.css'

export default function About() {
  return (
    <div className="page-container">
      <div className="page-content">
        <h1>About This Application 📖</h1>
        
        <section className="about-section">
          <h2>What is This App?</h2>
          <p>
            This is a demo application showcasing <strong>nested routing</strong> capabilities
            with React Router v6. It demonstrates how to organize your application with
            multiple routes and nested sub-routes.
          </p>
        </section>

        <section className="about-section">
          <h2>Route Structure</h2>
          <div className="route-tree">
            <div className="route-item">
              <strong>/</strong> - Home Page
            </div>
            <div className="route-item indent-1">
              <strong>/dashboard</strong> - Dashboard (Parent Route)
            </div>
            <div className="route-item indent-2">
              <strong>/dashboard/profile</strong> - User Profile
            </div>
            <div className="route-item indent-2">
              <strong>/dashboard/settings</strong> - User Settings
            </div>
            <div className="route-item indent-1">
              <strong>/about</strong> - About Page (You are here)
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Key Concepts</h2>
          <ul className="concept-list">
            <li>
              <strong>BrowserRouter:</strong> Wraps the application to enable routing
            </li>
            <li>
              <strong>Routes & Route:</strong> Define path and corresponding components
            </li>
            <li>
              <strong>Outlet:</strong> Renders nested routes in their parent layout
            </li>
            <li>
              <strong>Link:</strong> Navigate between routes without page reload
            </li>
            <li>
              <strong>Nested Routes:</strong> Parent-child route relationships
            </li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Try It Out</h2>
          <p>
            Click the links below to explore different sections of the app:
          </p>
          <div className="about-links">
            <Link to="/dashboard" className="btn">
              Dashboard
            </Link>
            <Link to="/dashboard/profile" className="btn">
              Profile
            </Link>
            <Link to="/dashboard/settings" className="btn">
              Settings
            </Link>
          </div>
        </section>

        <section className="about-section">
          <h2>Technologies Used</h2>
          <ul className="tech-list">
            <li>⚛️ React 19.2.6</li>
            <li>🛣️ React Router DOM v6</li>
            <li>⚡ Vite (Build Tool)</li>
            <li>🎨 CSS for Styling</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
