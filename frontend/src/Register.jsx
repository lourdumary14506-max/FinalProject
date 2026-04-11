import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Custom validation for specific logic like length
  const validateForm = () => {
    if (name.length < 2) return "Name is too short.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    return null;
  };

  const handleRegister = async (e) => {
    // This triggers after browser checks for empty fields and valid email format
    e.preventDefault();
    setError('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Redirect with a success message
        navigate('/login', { state: { message: "Registration successful! Please log in." } });
      } else {
        setError(data.error || "This email is already registered.");
      }
    } catch (err) {
      setError("Failed to connect to the server. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 font-sans">
      <div className="max-w-lg w-full bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
        <h2 className="text-4xl font-black text-center text-gray-800 mb-3">Join SkillLaunch</h2>
        <p className="text-center text-gray-500 mb-10 text-lg">Start building your business today.</p>
        
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-md font-medium rounded-r-lg">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleRegister}>
          <div>
            <label className="block text-lg font-bold text-gray-700 mb-2">Full Name</label>
            <input 
              type="text"
              required // Constraint: Check if empty
              className="w-full px-5 py-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500 transition text-lg" 
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-lg font-bold text-gray-700 mb-2">Email</label>
            <input 
              type="email"
              required // Constraint: Check for "@" and if empty
              className="w-full px-5 py-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500 transition text-lg" 
              placeholder="name@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-lg font-bold text-gray-700 mb-2">Password</label>
            <input 
              type="password"
              required // Constraint: Check if empty
              className="w-full px-5 py-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500 transition text-lg" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-white text-xl transition shadow-lg active:scale-95 ${
              loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 shadow-green-200'
            }`}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-10 text-center text-gray-600 text-lg">
          Already have an account? <Link to="/login" className="text-green-600 font-bold hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
