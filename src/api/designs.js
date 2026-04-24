const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

async function handleResponse(response) {
  const text = await response.text();
  const json = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const message = json?.detail || `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return json;
}

export async function createDesign({ name, ttlHours = 24 }) {
  const response = await fetch(`${API_BASE_URL}/designs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      payload: {
        name,
      },
      ttl_hours: ttlHours,
    }),
  });

  return handleResponse(response);
}

export async function getDesign({ designId, key }) {
  const url = new URL(`${API_BASE_URL}/designs/${designId}`);
  url.searchParams.set("key", key);

  const response = await fetch(url);
  return handleResponse(response);
}

export async function submitDesignJob({ designId, key, payload = {} }) {
  const response = await fetch(`${API_BASE_URL}/designs/${designId}/jobs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      key,
      payload,
    }),
  });

  return handleResponse(response);
}

export async function getDesignJobs({ designId, key }) {
  const url = new URL(`${API_BASE_URL}/designs/${designId}/jobs`);
  url.searchParams.set("key", key);

  const response = await fetch(url);
  return handleResponse(response);
}

export async function getJobStatus({ jobId }) {
  const response = await fetch(`${API_BASE_URL}/jobs/${jobId}`);
  return handleResponse(response);
}

export async function getJobResult({ jobId }) {
  const response = await fetch(`${API_BASE_URL}/jobs/${jobId}/result`);
  return handleResponse(response);
}
