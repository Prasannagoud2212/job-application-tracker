
import { useState, useEffect, useMemo } from 'react'
import './App.css'
import './index.css'
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication
} from './api/applications'

const STATUS_OPTIONS = ['Applied', 'Interview', 'Selected', 'Rejected']

const initialFormData = {
  companyName: '',
  jobRole: '',
  applicantName: '',
  appliedDate: new Date().toISOString().split('T')[0],
  status: 'Applied',
  notes: ''
}

// Login and Sign Up component
function AuthPage({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `https://job-application-tracker-api-cux2.onrender.com/api/auth/${isSignup ? 'signup' : 'login'}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(
            isSignup ? { name, email, password } : { email, password }
          )
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed')
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      onLogin(data.user)
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">▣</div>

        <h1>Job Application Tracker</h1>
        <p className="auth-subtitle">Manage your career journey</p>

        <h2>{isSignup ? 'Create Account' : 'Welcome Back'}</h2>

        <p className="auth-description">
          {isSignup
            ? 'Create an account to get started.'
            : 'Login to manage your applications.'}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button
            type="submit"
            className="btn-primary auth-submit"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : isSignup
                ? 'Create Account'
                : 'Login'}
          </button>
        </form>

        <p className="auth-switch">
          {isSignup
            ? 'Already have an account?'
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsSignup((prev) => !prev)
              setError('')
            }}
          >
            {isSignup ? 'Login' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  )
}

// Application form
function ApplicationForm({ application, onSuccess, onCancel }) {
  const [formData, setFormData] = useState(() => ({
    ...initialFormData,
    ...(application || {}),
    appliedDate: application?.appliedDate
      ? new Date(application.appliedDate).toISOString().split('T')[0]
      : initialFormData.appliedDate
  }))

  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const isEditing = Boolean(application)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError('')

    try {
      if (isEditing) {
        await updateApplication(application._id, formData)
      } else {
        await createApplication(formData)
      }

      onSuccess(isEditing)
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="add-application-form">
      <div className="form-group">
        <label htmlFor="companyName">Company Name *</label>
        <input
          id="companyName"
          name="companyName"
          type="text"
          value={formData.companyName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="jobRole">Job Role *</label>
        <input
          id="jobRole"
          name="jobRole"
          type="text"
          value={formData.jobRole}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="applicantName">Applicant Name *</label>
        <input
          id="applicantName"
          name="applicantName"
          type="text"
          value={formData.applicantName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="appliedDate">Applied Date</label>
        <input
          id="appliedDate"
          name="appliedDate"
          type="date"
          value={formData.appliedDate}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="notes">Notes (optional)</label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes || ''}
          onChange={handleChange}
          rows={3}
        />
      </div>

      {submitError && <p className="error" role="alert">{submitError}</p>}

      <div className="form-actions">
        <button
          type="button"
          className="btn-cancel"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancel
        </button>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting
            ? 'Saving...'
            : isEditing
              ? 'Update Application'
              : 'Add Application'}
        </button>
      </div>
    </form>
  )
}

function formatDate(date) {
  return date ? new Date(date).toLocaleDateString() : '-'
}

// Dashboard component
function Dashboard({ applications, statusCounts, loading, error, onViewAll }) {
  const recentApplications = applications.slice(0, 3)

  return (
    <section className="dashboard-content">
      <div className="dashboard-header">
        <h2>Dashboard</h2>
      </div>

      <section className="stats-grid">
        {Object.entries(statusCounts).map(([label, count]) => (
          <div key={label} className="stat-card">
            <h3>{label}</h3>
            <p className="stat-count">{count}</p>
          </div>
        ))}
      </section>

      <section className="applications-table">
        <div className="table-header">
          <h2>Recent Applications</h2>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="error">Error: {error}</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Job Role</th>
                <th>Status</th>
                <th>Applied Date</th>
              </tr>
            </thead>

            <tbody>
              {recentApplications.map((app) => (
                <tr key={app._id}>
                  <td>{app.companyName}</td>
                  <td>{app.jobRole}</td>
                  <td>
                    <span className={`status-${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>
                  </td>
                  <td>{formatDate(app.appliedDate)}</td>
                </tr>
              ))}

              {recentApplications.length === 0 && (
                <tr>
                  <td colSpan={4} className="no-results">
                    No applications added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}

      <div className="view-all-container">
  <button
    type="button"
    className="view-all-link"
    onClick={onViewAll}
  >
    View All Applications <span>→</span>
  </button>
</div>
      </section>
    </section>
  )
}

// Applications page
function ApplicationsPage({
  applications,
  loading,
  error,
  onRefresh,
  onDelete,
  onSuccess
}) {
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingApplication, setEditingApplication] = useState(null)
  const [successMessage, setSuccessMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const handleFormSuccess = (isEditing) => {
    setShowAddForm(false)
    setEditingApplication(null)

    setSuccessMessage(
      isEditing
        ? 'Application updated successfully.'
        : 'Application added successfully.'
    )

    onSuccess()
  }

  const filteredApplications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return applications.filter((app) => {
      const matchesSearch =
        !query ||
        (app.companyName || '').toLowerCase().includes(query) ||
        (app.jobRole || '').toLowerCase().includes(query)

      const matchesStatus =
        statusFilter === 'All' || app.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [applications, searchQuery, statusFilter])

  return (
    <section className="dashboard-content">
      <div className="dashboard-header">
        <h2>Applications</h2>

        <button
          type="button"
          className="btn-primary"
          onClick={() => {
            setEditingApplication(null)
            setShowAddForm((prev) => !prev)
            setSuccessMessage('')
          }}
        >
          {showAddForm ? 'Close' : 'Add Application'}
        </button>
      </div>

      {successMessage && (
        <p className="success-message" role="status">
          {successMessage}
        </p>
      )}

      {(showAddForm || editingApplication) && (
        <ApplicationForm
          key={editingApplication?._id || 'new'}
          application={editingApplication}
          onSuccess={handleFormSuccess}
          onCancel={() => {
            setShowAddForm(false)
            setEditingApplication(null)
          }}
        />
      )}

      <section className="applications-table">
        <div className="search-filter-bar">
          <div className="search-field">
            <label htmlFor="application-search">Search</label>
            <input
              id="application-search"
              type="search"
              placeholder="Search by company or job role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-field">
            <label htmlFor="status-filter">Status</label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All</option>
              {STATUS_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="error">Error: {error}</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Job Role</th>
                <th>Applicant Name</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((app) => (
                <tr key={app._id} className="app-row">
                  <td>{app.companyName}</td>
                  <td>{app.jobRole}</td>
                  <td>{app.applicantName}</td>
                  <td>{formatDate(app.appliedDate)}</td>
                  <td>
                    <span className={`status-${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        setShowAddForm(false)
                        setEditingApplication(app)
                        setSuccessMessage('')
                      }}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => onDelete(app._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td colSpan={6} className="no-results">
                    No applications match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </section>
    </section>
  )
}

// Sidebar component

function Sidebar({ currentPage, onNavigate, user, onLogout }) {
  return (
    <aside className="sidebar">
      <nav>
        <button
          className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
          type="button"
          onClick={() => onNavigate('dashboard')}
        >
          <span className="nav-icon">⌂</span>
          Dashboard
        </button>

        <button
          className={`nav-link ${currentPage === 'applications' ? 'active' : ''}`}
          type="button"
          onClick={() => onNavigate('applications')}
        >
          <span className="nav-icon">▤</span>
          Applications
        </button>
      </nav>

      
<div className="sidebar-profile">
  <div className="profile-user">
    <div className="profile-avatar">
      {user?.name?.charAt(0).toUpperCase()}
    </div>
    <span className="profile-name">{user?.name}</span>
  </div>

  <button
    type="button"
    className="profile-logout"
    onClick={onLogout}
  >
    <span>⇥</span>
    Logout
  </button>
</div>

    </aside>
  )
}

// Header component

function Header({ onMenuClick, menuOpen }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-logo">▣</div>
        <div>
          <h1>Job Application Tracker</h1>
          <p>Manage your career journey</p>
        </div>
      </div>

      <button
        type="button"
        className="menu-toggle"
        onClick={onMenuClick}
        aria-label="Toggle navigation"
      >
        {menuOpen ? '×' : '☰'}
      </button>
    </header>
  )
}


// Main App component
function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem('token')
  )

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  const [currentPage, setCurrentPage] = useState('dashboard')
  const [menuOpen, setMenuOpen] = useState(false)
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
    setApplications([])
    setCurrentPage('dashboard')
    setError('')
  }

  const fetchApplications = async () => {
    try {
      const data = await getApplications()
      setApplications(data)
      setError('')
    } catch (err) {
      setError(err.message || 'Failed to load applications.')

      if (
        err.message.includes('401') ||
        err.message.toLowerCase().includes('token')
      ) {
        handleLogout()
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      setLoading(true)
      fetchApplications()
    } else {
      setApplications([])
      setLoading(false)
    }
  }, [token])

  const handleLogin = (loggedInUser) => {
    setToken(localStorage.getItem('token'))
    setUser(loggedInUser)
    setCurrentPage('dashboard')
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (!confirmDelete) return

    try {
      await deleteApplication(id)
      await fetchApplications()
    } catch (err) {
      setError(err.message || 'Failed to delete application.')
    }
  }

  const statusCounts = {
    Total: applications.length,
    Applied: applications.filter((a) => a.status === 'Applied').length,
    Interview: applications.filter((a) => a.status === 'Interview').length,
    Selected: applications.filter((a) => a.status === 'Selected').length,
    Rejected: applications.filter((a) => a.status === 'Rejected').length
  }

  if (!token) {
    return <AuthPage onLogin={handleLogin} />
  }

  return (
    <div className="app-container">
    <Header
  onMenuClick={() => setMenuOpen((prev) => !prev)}
  menuOpen={menuOpen}
/>
{menuOpen && (
  <div className="mobile-navigation">

      <div className="mobile-profile">
      <span className="profile-avatar">
        {user?.name?.charAt(0).toUpperCase()}
      </span>
      <span>{user?.name}</span>
    </div>

    <button
      type="button"
      onClick={() => {
        setCurrentPage('dashboard')
        setMenuOpen(false)
      }}
    >
      ⌂ Dashboard
    </button>

    <button
      type="button"
      onClick={() => {
        setCurrentPage('applications')
        setMenuOpen(false)
      }}
    >
      ▤ Applications
    </button>

  
    <button
      type="button"
      className="mobile-logout"
      onClick={handleLogout}
    >
      ⇥ Logout
    </button>
  </div>
)}

      <div className="layout">
       <Sidebar
  currentPage={currentPage}
  onNavigate={setCurrentPage}
  user={user}
  onLogout={handleLogout}
/>

        <main className="main-content">
          {currentPage === 'dashboard' ? (
            <Dashboard
              applications={applications}
              statusCounts={statusCounts}
              loading={loading}
              error={error}
              onViewAll={() => setCurrentPage('applications')}
            />
          ) : (
            <ApplicationsPage
              applications={applications}
              loading={loading}
              error={error}
              onRefresh={fetchApplications}
              onDelete={handleDelete}
              onSuccess={fetchApplications}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
