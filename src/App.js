import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';

const App = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="container">
      <h2>{isLogin ? 'Login' : 'Signup'}</h2>
      {isLogin ? <LoginForm /> : <SignupForm />}
      <p onClick={toggleForm} className="toggle-link">
        {isLogin ? "Don't have an account? Signup" : "Already have an account? Login"}
      </p>
    </div>
  );
};

export default App;
