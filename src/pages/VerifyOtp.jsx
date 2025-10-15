// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function VerifyOtp() {
//   const [otp, setOtp] = useState('');
//   const [message, setMessage] = useState('');
//   const navigate = useNavigate();
//   const email = localStorage.getItem('resetEmail');

//   const handleVerifyOtp = async () => {
//     try {
//       const res = await axios.post(`http://localhost:8080/api/forgot-password/verify-otp?email=${email}&otp=${otp}`);
//       setMessage(res.data);
//       if (res.data === 'Verified') {
//         navigate('/reset-password');
//       }
//     } catch (err) {
//       setMessage('Verification failed');
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="text-center">Verify OTP</h2>
//       <div className="form-group">
//         <label>Enter OTP</label>
//         <input
//           type="text"
//           className="form-control"
//           value={otp}
//           onChange={(e) => setOtp(e.target.value)}
//         />
//       </div>
//       <button className="btn btn-primary mt-3" onClick={handleVerifyOtp}>Verify</button>
//       <p className="mt-3 text-danger">{message}</p>
//     </div>
//   );
// }

// export default VerifyOtp;
