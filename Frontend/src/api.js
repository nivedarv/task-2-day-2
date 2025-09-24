const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api';

export async function api(path, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch(e) { json = text; }

  if (!res.ok) {
    const msg = (json && (json.message || (json.errors && json.errors.map(e=>e.msg).join(', ')))) || res.statusText;
    const error = new Error(msg);
    error.status = res.status;
    error.body = json;
    throw error;
  }
  return json;
}
