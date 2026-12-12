
const BASE_URL = 'https://job-application-tracker-api-cux2.onrender.com/api/applications';

// Get the login token
function getAuthHeaders() {
  const token = localStorage.getItem('token');

  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  };
}

async function handleResponse(response) {
  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}`;

    try {
      const errorData = await response.json();
      errorMessage = errorData?.error || errorData?.message || errorMessage;
    } catch {
      // Ignore JSON parsing errors
    }

    throw new Error(errorMessage);
  }

  return response.json();
}

// Get all applications
export async function getApplications() {
  const response = await fetch(BASE_URL, {
    headers: getAuthHeaders()
  });

  return handleResponse(response);
}

// Get one application by ID
export async function getApplicationById(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    headers: getAuthHeaders()
  });

  return handleResponse(response);
}

// Create application
export async function createApplication(data) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data)
  });

  return handleResponse(response);
}

// Update application
export async function updateApplication(id, data) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data)
  });

  return handleResponse(response);
}

// Delete application
export async function deleteApplication(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });

  return handleResponse(response);
}
