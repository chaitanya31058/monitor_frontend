// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function ResetPassword() {
//   const [newPassword, setNewPassword] = useState('');
//   const [message, setMessage] = useState('');
//   const navigate = useNavigate();
//   const email = localStorage.getItem('resetEmail');

//   const handleReset = async () => {
//     try {
//       const res = await axios.post(`http://localhost:8080/api/forgot-password/reset?email=${email}&newPassword=${newPassword}`);
//       setMessage(res.data);
//       if (res.data === 'Password reset successful') {
//         localStorage.removeItem('resetEmail');
//         navigate('/login');
//       }
//     } catch (err) {
//       setMessage('Reset failed');
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="text-center">Reset Password</h2>
//       <div className="form-group">
//         <label>New Password</label>
//         <input
//           type="password"
//           className="form-control"
//           value={newPassword}
//           onChange={(e) => setNewPassword(e.target.value)}
//         />
//       </div>
//       <button className="btn btn-success mt-3" onClick={handleReset}>Reset Password</button>
//       <p className="mt-3 text-info">{message}</p>
//     </div>
//   );
// }

// export default ResetPassword;
