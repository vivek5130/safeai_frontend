const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) throw new Error(`API request failed (${response.status})`);
  return response.json();
}

export const getServices = () => request('/services');
export const getDashboard = (filters) => {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) if (value) params.set(key, value);
  return request(`/dashboard?${params.toString()}`);
};

export const getServiceSummary = (query) => {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (value !== undefined && value !== '') params.set(key, value);
  return request(`/services/summary?${params.toString()}`);
};

export const postSearch = (payload) => request('/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload)
});
