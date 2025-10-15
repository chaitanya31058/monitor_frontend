// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function ForgotPassword() {
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');
//   const navigate = useNavigate();

//   const handleSendOtp = async () => {
//     try {
//       const res = await axios.post(`http://localhost:8080/api/forgot-password/send-otp?email=${email}`);
//       setMessage(res.data);
//       if (res.data === 'OTP sent') {
//         localStorage.setItem('resetEmail', email);
//         navigate('/verify-otp');
//       }
//     } catch (err) {
//       setMessage('Error sending OTP');
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="text-center">Forgot Password</h2>
//       <div className="form-group">
//         <label>Email address</label>
//         <input
//           type="email"
//           className="form-control"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//       </div>
//       <button className="btn btn-primary mt-3" onClick={handleSendOtp}>Send OTP</button>
//       <p className="mt-3 text-success">{message}</p>
//     </div>
//   );
// }

// export default ForgotPassword;
