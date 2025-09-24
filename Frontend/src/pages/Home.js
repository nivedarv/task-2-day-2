import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      // try localStorage first (faster)
      const local = localStorage.getItem('user');
      if (local) {
        setUser(JSON.parse(local));
        setLoading(false);
      }
      try {
        const res = await api('/users/me', { method: 'GET' });
        setUser(res);
        localStorage.setItem('user', JSON.stringify(res));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function signOut() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/signin');
  }

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>No user data</div>;

  return (
    <div>
      <h2>Home</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}
