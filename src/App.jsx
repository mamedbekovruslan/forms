import React from 'react';
import './App.css';
import SignIn from "./Components/SighIn/SignIn.jsx";
import SignUp from "./Components/SignUp/SignUp.jsx";
import InputPlayground from "./Components/InputPlayGround/InputPlayGround.jsx";

const App = () => {
    const handleSignIn = (data) => {
        console.log('SignIn data:', data);
    };

    const handleSignUp = (data) => {
        console.log('SignUp data:', data);
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>Формы авторизации</h1>
            </header>

            <div className="forms-container">
                <SignIn onSubmit={handleSignIn} />
                <SignUp onSubmit={handleSignUp} />
            </div>

            <InputPlayground />
        </div>
    );
};

export default App;