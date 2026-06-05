import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import Activities from './components/Activities'
import Leaderboard from './components/Leaderboard'
import Teams from './components/Teams'
import Users from './components/Users'
import Workouts from './components/Workouts'
import { apiBaseUrl, isApiConfigured } from './api'
import octofitLogo from '../../../docs/octofitapp-small.png'
import './App.css'

const navigationItems = [
  { to: '/users', label: 'Users' },
  { to: '/teams', label: 'Teams' },
  { to: '/activities', label: 'Activities' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/workouts', label: 'Workouts' },
]

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-lockup">
          <img src={octofitLogo} alt="Octofit Tracker" className="brand-logo" />
          <div>
            <p className="eyebrow">Octofit Tracker</p>
            <h1>Fitness operations dashboard</h1>
          </div>
        </div>
        <div className={`api-status ${isApiConfigured ? 'configured' : 'missing'}`}>
          {isApiConfigured ? apiBaseUrl : 'VITE_CODESPACE_NAME is not set'}
        </div>
      </header>

      <nav className="app-nav" aria-label="Octofit sections">
        {navigationItems.map((item) => (
          <NavLink key={item.to} to={item.to}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<Users />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
