
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthForm() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/auth/signin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.token); // optional: save token
                navigate('/dashboard'); // redirect
            } else {
                setError(data.message || 'Login failed');
            }
        } catch (err) {
            console.log(err)
            setError('Server error');
        }
    };

    const handleSignup = async () => {
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                navigate('/dashboard'); // or redirect to login
            } else {
                setError(data.message || 'Signup failed');
            }
        } catch (err) {
            setError('Server error');
        }
    };

    return (
        <div className="container">
            <div className="form-container">
                <div className="form-toggle">
                    <button className={isLogin ? 'active' : ''} onClick={() => setIsLogin(true)}>Login</button>
                    <button className={!isLogin ? 'active' : ''} onClick={() => setIsLogin(false)}>Signup</button>
                </div>

                <div className="form">
                    <h2>{isLogin ? 'Login Form' : 'Signup Form'}</h2>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    {!isLogin && (
                        <input type="password" placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                    )}
                    {isLogin ? (
                        <>
                            <a href="#"> Forgot password</a>
                            <button onClick={handleLogin}>Login</button>
                            <p>Not a Member? <a href="#" onClick={() => setIsLogin(false)}> Signup Now</a></p>
                        </>
                    ) : (
                        <button onClick={handleSignup}>SignUp</button>
                    )}
                </div>
            </div>
        </div>

    );
}


