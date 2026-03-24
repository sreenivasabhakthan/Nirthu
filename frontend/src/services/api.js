const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
};

export const usageApi = {
  getStatus: () => request('/status'),
  updateUsage: (deltaSeconds) =>
    request('/update-usage', {
      method: 'POST',
      body: JSON.stringify({ deltaSeconds })
    }),
  resetDaily: () =>
    request('/reset', {
      method: 'POST'
    })
};
