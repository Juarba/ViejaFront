import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


export const ChangePassword = () => {
const [oldPassword, setOldPassword] = useState('');
const [newPassword, setNewPassword] = useState('');
const [confirmPassword, setConfirmPassword] = useState('');
const [error, setError] = useState('');
const [success, setSuccess] = useState(false);
const navigate = useNavigate();


const handleSubmit = (e) => {
e.preventDefault();


if (!oldPassword || !newPassword || !confirmPassword) {
setError('All fields are required.');
return;
}
if (newPassword !== confirmPassword) {
setError('New password and confirmation do not match.');
return;
}
if (oldPassword === newPassword) {
setError('New password must be different from old password.');
return;
}


setError('');
setSuccess(true);
};

  return (
<div className="relative flex min-h-[100vh] items-center justify-center px-3">
<div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow">
<h3 className="mb-4 text-center text-xl font-semibold">Change Password</h3>


{error && (
<div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
{error}
</div>
)}


<form onSubmit={handleSubmit} className="space-y-3">
<div className="space-y-1">
<label htmlFor="oldPassword" className="text-sm font-medium text-zinc-700">Old Password</label>
<input
id="oldPassword"
type="password"
value={oldPassword}
onChange={(e) => setOldPassword(e.target.value)}
placeholder="Enter old password"
className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
/>
</div>


<div className="space-y-1">
<label htmlFor="newPassword" className="text-sm font-medium text-zinc-700">New Password</label>
<input
id="newPassword"
type="password"
value={newPassword}
onChange={(e) => setNewPassword(e.target.value)}
placeholder="Enter new password"
className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
/>
</div>


<div className="space-y-1">
<label htmlFor="confirmPassword" className="text-sm font-medium text-zinc-700">Confirm Password</label>
<input
id="confirmPassword"
type="password"
value={confirmPassword}
onChange={(e) => setConfirmPassword(e.target.value)}
placeholder="Confirm new password"
className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
/>
</div>


<button
type="submit"
className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-[brand] px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-white hover:text-[brand] hover:ring-1 hover:ring-[brand] focus:outline-none"
>
Submit
</button>
</form>
</div>


{success && (
<div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-[fadeIn_0.5s_ease_forwards]">
<div className="w-[90%] max-w-md rounded-2xl bg-white p-6 text-center shadow-xl">
<div className="mb-3">
<img src="/public/images/IllustrationSuccess.png" alt="Success" className="mx-auto" />
</div>
<h4 className="mb-2 text-lg font-semibold">Contraseña cambiada</h4>
<p className="mb-4 text-sm text-zinc-600">La contraseña se ha modificado correctamente, puede volver a iniciar sesión con una contraseña nueva.</p>
<button
className="inline-flex items-center rounded-xl bg-[brand] px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-white hover:text-[brand] hover:ring-1 hover:ring-[brand] focus:outline-none"
onClick={() => navigate('/login')}
>
Continue
</button>
</div>
</div>
)}
</div>
);
};


export default ChangePassword;