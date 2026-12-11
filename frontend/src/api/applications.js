const BASE_URL = 'http://localhost:5000/api/applications';

async function handleResponse(response) {
  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}`;
    try {
      const errorData = await response.json();
      if (errorData?.error) {
        errorMessage = errorData.error;
      }
    } catch {
      // ignore JSON parse failure; use status text below
    }
    throw new Error(errorMessage);
  }
  return response.json();
}

/**
 * GET all applications
 * @returns {Promise<Array>}
 */
export async function getApplications() {
  const response = await fetch(BASE_URL);
  return handleResponse(response);
}

/**
 * GET one application by ID
 * @param {string} id
 * @returns {Promise<Object>}
 */
export async function getApplicationById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  return handleResponse(response);
}

/**
 * POST a new application
 * @param {Object} data
 * @returns {Promise<Object>} created application
 */
export async function createApplication(data) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return handleResponse(response);
}

/**
 * PUT update an existing application
 * @param {string} id
 * @param {Object} data
 * @returns {Promise<Object>} updated application
 */
export async function updateApplication(id, data) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return handleResponse(response);
}

/**
 * DELETE an application
 * @param {string} id
 * @returns {Promise<Object>} backend's JSON response
 */
export async function deleteApplication(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE'
  });
  return handleResponse(response);
}
