// fetch() that sends the login token with the request
export const authFetch = async (url, options = {}) => {
  const token = localStorage.getItem('authToken');
  const response = await fetch(url, {
    ...options,
    headers: { ...options.headers, ...(token && { Authorization: `Bearer ${token}` }) },
  });
  if (response.status === 401) {
    // Token missing or expired
    localStorage.clear();
    window.location.href = '/login';
  }
  return response;
};
