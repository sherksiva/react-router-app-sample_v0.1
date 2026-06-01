import { Link } from 'react-router-dom'
import './Pages.css'

export default function NotFound() {
  return (
    <div className="page-container">
      <div className="page-content center">
        <h1>404 - Page Not Found 🤔</h1>
        <p>Sorry, the page you're looking for doesn't exist.</p>
        
        <div className="error-icon">404</div>
        
        <Link to="/" className="btn">
          Go Back Home
        </Link>
      </div>
    </div>
  )
}
