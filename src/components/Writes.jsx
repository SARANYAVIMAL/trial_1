import React from 'react';
import './Writes.css';

const Login = () => {
  return (
    <div className='login-container'>
        <div className='login-card'>
            <h2>Welcome Back,Food Lover!</h2>
            <p>Discover, cook, and share delicious recipes.</p>

            <form>
                <label>User Name/Email Id</label>
                <input type="text" placeholder="Enter User name or Email Id"/>
                <label>Password</label>
                <input type="password" placeholder="Enter Password"/>
                <div className='forgot'>
                    <a href="#">Forgot Password</a>
                </div>
                <button className='login-btn'>Login</button>
                <p className='register-text'>Dont't have an account?<span>Register</span></p>
                <button className='google-btn'>
                    Continue With Google
                </button>
            </form>
        </div>
    </div>
  )
}
export default Login