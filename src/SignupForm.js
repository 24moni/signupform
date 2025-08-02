import React, { useState } from 'react';

const SignupForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = e => {
    e.preventDefault();
    alert(`Signing up with\nEmail: ${email}\nPassword: ${password}`);
  };

  return (
    <form onSubmit={handleSignup}>
      <input type="email" placeholder="Email" required onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" required onChange={e => setPassword(e.target.value)} />
      <button type="submit">Signup</button>
    </form>
  );
};

export default SignupForm;
