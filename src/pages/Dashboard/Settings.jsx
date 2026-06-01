import { useState } from 'react'
import './DashboardPages.css'

export default function Settings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    darkMode: false,
    twoFactor: false,
    privateProfile: false,
  })

  const handleToggle = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }))
  }

  return (
    <div className="dashboard-page">
      <h2>⚙️ Settings</h2>
      
      <div className="settings-container">
        <div className="settings-section">
          <h3>Notifications</h3>
          <div className="setting-item">
            <div className="setting-label">
              <label htmlFor="emailNotifications">Email Notifications</label>
              <p>Receive email updates about your account</p>
            </div>
            <label className="toggle">
              <input
                id="emailNotifications"
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={() => handleToggle('emailNotifications')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>Display</h3>
          <div className="setting-item">
            <div className="setting-label">
              <label htmlFor="darkMode">Dark Mode</label>
              <p>Enable dark theme for the application</p>
            </div>
            <label className="toggle">
              <input
                id="darkMode"
                type="checkbox"
                checked={settings.darkMode}
                onChange={() => handleToggle('darkMode')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>Security</h3>
          <div className="setting-item">
            <div className="setting-label">
              <label htmlFor="twoFactor">Two-Factor Authentication</label>
              <p>Add an extra layer of security to your account</p>
            </div>
            <label className="toggle">
              <input
                id="twoFactor"
                type="checkbox"
                checked={settings.twoFactor}
                onChange={() => handleToggle('twoFactor')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-label">
              <label htmlFor="privateProfile">Private Profile</label>
              <p>Make your profile visible only to you</p>
            </div>
            <label className="toggle">
              <input
                id="privateProfile"
                type="checkbox"
                checked={settings.privateProfile}
                onChange={() => handleToggle('privateProfile')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-actions">
          <button className="btn btn-primary">Save Settings</button>
          <button className="btn btn-secondary">Reset to Default</button>
        </div>
      </div>
    </div>
  )
}
