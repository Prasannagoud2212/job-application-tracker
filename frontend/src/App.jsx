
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

        <div className="table-header">
          <button
            type="button"
            className="btn-primary"
            onClick={onViewAll}
          >
            View All Applications
          </button>
        </div>
      </section>
    </section>
  )
}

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


function Sidebar({ currentPage, onNavigate }) {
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
    </aside>
  )
}

function Header() {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-logo">▣</div>
        <div>
          <h1>Job Application Tracker</h1>
          <p>Manage your career journey</p>
        </div>
      </div>
    </header>
  )
}

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchApplications = async () => {
    try {
      const data = await getApplications()
      setApplications(data)
      setError('')
    } catch (err) {
      setError(err.message || 'Failed to load applications.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchApplications()
  }, [])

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

  return (
    <div className="app-container">
      <Header />

      <div className="layout">
        <Sidebar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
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
