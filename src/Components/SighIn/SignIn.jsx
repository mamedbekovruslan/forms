import React, { useState } from 'react';
import './SignIn.module.css';
import Input from "../Input/Input.jsx";

const SignIn = ({ onSubmit }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ email, password });
    };

    return (
        <div className="signin-container">
            <h2 className="signin-title">Вход</h2>
            <form className="signin-form" onSubmit={handleSubmit}>
                <Input
                    label="Email"
                    type="email"
                    placeholder="Ваш email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <Input
                    label="Пароль"
                    type="password"
                    placeholder="Ваш пароль"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit" className="signin-button">
                    Войти
                </button>
            </form>
        </div>
    );
};

export default SignIn;