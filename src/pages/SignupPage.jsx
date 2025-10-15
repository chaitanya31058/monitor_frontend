// src/pages/SignupPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/api/signup', { email, password });
      alert(res.data);
      if (res.data === 'Signup successful') navigate('/login');
    } catch {
      alert('Signup failed. Try again.');
    }
  };

  return (
    <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
      <form onSubmit={handleSubmit} className="p-4 border rounded shadow bg-white" style={{ width: '350px' }}>
        <h3 className="mb-3 text-center">Sign Up</h3>
        <input type="email" className="form-control mb-3" placeholder="Email" value={email}
               onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" className="form-control mb-3" placeholder="Password" value={password}
               onChange={(e) => setPassword(e.target.value)} required />
        <button className="btn btn-primary w-100">Sign Up</button>
        <p className="text-center mt-3">
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
}

export default SignupPage;
