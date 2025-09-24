import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function SignIn() {
  const [form, setForm] = useState({ email:'', password:'' });
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr('');
    if (!form.email || !form.password) return setErr('All fields are required');
    try {
      const res = await api('/auth/signin', {
        method: 'POST',
        body: JSON.stringify(form)
      });
      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res.user));
      navigate('/');
    } catch (error) {
      setErr(error.message || 'Sign in failed');
    }
  }

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>Sign In</h2>
      {err && <div style={{ color: 'red' }}>{err}</div>}
      <form onSubmit={submit}>
        <div><input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} /></div>
        <div><input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} /></div>
        <button type="submit">Sign In</button>
      </form>
    </div>
  )
}
