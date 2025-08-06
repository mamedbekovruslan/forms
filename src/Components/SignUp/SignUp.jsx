import React, { useState } from 'react';
import './SignUp.module.css';
import Input from "../Input/Input.jsx";

const SignUp = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        username: '',
        email: '',
        gender: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (field) => (e) => {
        setFormData(prev => ({
            ...prev,
            [field]: e.target.value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="signup-container">
            <h2 className="signup-title">Регистрация</h2>
            <form className="signup-form" onSubmit={handleSubmit}>
                <Input
                    label="Полное имя"
                    placeholder="Ваше полное имя"
                    required
                    value={formData.name}
                    onChange={handleChange('name')}
                />

                <Input
                    label="Имя пользователя"
                    placeholder="Ваш никнейм"
                    required
                    value={formData.username}
                    onChange={handleChange('username')}
                    icon={<span>@</span>}
                />

                <Input
                    label="Email"
                    type="email"
                    placeholder="Ваш email"
                    required
                    value={formData.email}
                    onChange={handleChange('email')}
                />

                <div className="gender-group">
                    <label className="gender-option">
                        <input
                            type="radio"
                            name="gender"
                            value="male"
                            checked={formData.gender === 'male'}
                            onChange={handleChange('gender')}
                        />
                        Мужской
                    </label>

                    <label className="gender-option">
                        <input
                            type="radio"
                            name="gender"
                            value="female"
                            checked={formData.gender === 'female'}
                            onChange={handleChange('gender')}
                        />
                        Женский
                    </label>
                </div>

                <Input
                    label="Пароль"
                    type="password"
                    placeholder="Ваш пароль"
                    required
                    value={formData.password}
                    onChange={handleChange('password')}
                />

                <Input
                    label="Подтверждение пароля"
                    type="password"
                    placeholder="Повторите пароль"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange('confirmPassword')}
                />

                <button type="submit" className="signup-button">
                    Зарегистрироваться
                </button>
            </form>
        </div>
    );
};

export default SignUp;