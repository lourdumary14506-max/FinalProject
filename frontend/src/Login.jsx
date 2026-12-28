import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('userName', data.name);
        localStorage.setItem('userEmail', data.email);
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userCity', data.city || 'Chennai'); 

        const isTutorEmail = /^tutor([1-9]|[1-4][0-9]|50)@gmail\.com$/.test(email);
        const isVendorEmail = /^vendor([1-9]|1[0-9]|2[0-5])@gmail\.com$/.test(email);

        if (email === 'admin@gmail.com') {
          window.location.href = "/admin-dashboard";
        } else if (isVendorEmail) {
          window.location.href = "/vendor-dashboard";
        } else if (email === 'courseadder@gmail.com' || isTutorEmail) {
          window.location.href = "/add-course";
        } else {
          // Redirect learners to the main landing page
          window.location.href = "/";
        }
      } else {
        setError(data.error || "Invalid email or password.");
      }
    } catch (err) {
      setError("Server connection failed. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 font-sans">
      <div className="max-w-lg w-full bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
        <h2 className="text-4xl font-black text-center text-gray-800 mb-3">Welcome Back</h2>
        <p className="text-center text-gray-500 mb-10 text-lg">Continue your journey to independence.</p>
        
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-md font-medium rounded-r-lg">
            {error}
          </div>
        )}

        <form className="space-y-7" onSubmit={handleLogin}>
          <div>
            <label className="block text-lg font-bold text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" required
              className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none transition text-lg" 
              placeholder="name@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-lg font-bold text-gray-700 mb-2">Password</label>
            <input 
              type="password" required
              className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none transition text-lg" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit" disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-white text-xl transition shadow-lg active:scale-95 ${
              loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 shadow-green-200'
            }`}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-10 text-center text-gray-600 text-lg">
          New user? <Link to="/register" className="text-green-600 font-bold hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;