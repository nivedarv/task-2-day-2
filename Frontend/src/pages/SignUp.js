import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function SignUp() {
  const [form, setForm] = useState({ name:'', phone:'', email:'', password:'' });
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr('');
    if (!form.name || !form.phone || !form.email || !form.password) return setErr('All fields are required');
    try {
      const res = await api('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(form)
      });
      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res.user));
      navigate('/');
    } catch (error) {
      setErr(error.message || 'Signup failed');
    }
  }

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>Sign Up</h2>
      {err && <div style={{ color: 'red' }}>{err}</div>}
      <form onSubmit={submit}>
        <div><input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} /></div>
        <div><input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} /></div>
        <div><input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} /></div>
        <div><input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} /></div>
        <button type="submit">Sign Up</button>
      </form>
    </div>
  )
}
