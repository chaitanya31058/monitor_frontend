// src/pages/LoginPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/api/login', { email, password });
      if (res.data === true) navigate('/exam');
      else alert('Invalid credentials');
    } catch {
      alert('Login error');
    }
  };

  return (
    <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
      <form onSubmit={handleLogin} className="p-4 border rounded shadow bg-white" style={{ width: '350px' }}>
        <h3 className="mb-3 text-center">Login</h3>
        <input type="email" className="form-control mb-3" placeholder="Email" value={email}
               onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" className="form-control mb-3" placeholder="Password" value={password}
               onChange={(e) => setPassword(e.target.value)} required />
        <button className="btn btn-success w-100">Login</button>
        <p className="text-center mt-3">
          Don't have an account? <a href="/signup">Sign Up</a><br />
          <a href="#">Forgot Password?</a>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
