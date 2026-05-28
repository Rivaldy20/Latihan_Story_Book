import React from 'react';
import { createRoot } from 'react-dom/client';
import Login from './components/login.jsx';
import './styles/theme.css';

const handleLogin = async ({ username, password }) => {
  console.log('Login payload:', { username, password });

  // TODO: Ganti bagian ini dengan integrasi API login Anda.
  // Contoh:
  // const response = await fetch('/api/login', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ username, password }),
  // });
  //
  // if (!response.ok) {
  //   throw new Error('Login gagal');
  // }
};

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Login onSubmit={handleLogin} />
  </React.StrictMode>
);
