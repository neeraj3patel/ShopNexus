
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useDispatch } from 'react-redux';
import { setUser, setAccessToken, setError, setLoading } from '../redux/authSlice';

const LoginPage = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoadingState] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoadingState(true);
    setErrorMsg('');
    try {
      const res = await api.post('/api/auth/login', { email, password });
      dispatch(setUser(res.data.user));
      dispatch(setAccessToken(res.data.accessToken));
      setLoadingState(false);
      window.location.href = '/';
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Login failed');
      setLoadingState(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-4 max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-primary">Login</h1>
        <form onSubmit={handleSubmit} className="bg-white shadow rounded p-6">
          <div className="mb-4">
            <label className="block mb-2 text-sm font-semibold text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded focus:outline-none focus:border-primary"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-sm font-semibold text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded focus:outline-none focus:border-primary"
            />
          </div>
          {errorMsg && <p className="text-red-500 mb-2">{errorMsg}</p>}
          <button
            type="submit"
            className="w-full bg-primary text-white py-2 rounded font-semibold hover:bg-secondary transition mb-2"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <div className="text-center mt-2">
            <span className="text-sm text-gray-600">Don't have an account? </span>
            <a href="/register" className="text-secondary font-semibold hover:underline">Register</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
