import { useState } from "react";

function Authentication({onlogin,onRegister,setError}){
    const[view,setView] =useState('login');
    const[name,setName] =useState('');
    const[email,setEmail] = useState('');
    const[number,setNumber] = useState('');
    const[password,setPassword] = useState('')

    const FormSubmit = (e) =>{
        e.preventDefault();
        if (view === 'login'){
            onlogin(name,password)
        }else{
            onRegister(name,email,number,password)
        }
    };

    return(
        <div className="auth-container">

            <div className="auth-card">

                <div className="auth-header">
                    <h1 className="auth-logo">RL-CUBE</h1>

                    <h2 className="auth-heading">
                        {view === 'login'? 'Welcome': 'Create Account'}
                    </h2>

                    <p className="auth-subtitle">
                        {view === 'login'? 'Enter You Details':'Please Register First'}
                    </p>
                </div>

                <div className="auth-tabs">
                    <button
                        type="button"
                        className={`auth-tab ${view === 'login' ? 'active' : ''}`}
                        onClick={()=>{setView('login');setError('');}}
                    >
                        SignIn
                    </button>

                    <button
                        type="button"
                        className={`auth-tab ${view === 'register' ? 'active' : ''}`}
                        onClick={()=>{setView('register');setError('');}}
                    >
                        SignUP
                    </button>
                </div>

                <form className="auth-form" onSubmit={FormSubmit}>

                    <div className="auth-form-group">
                        <label className="auth-label">Name:</label>

                        <input
                            className="auth-input"
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={e=>setName(e.target.value)}
                            required
                        />
                    </div>

                    {view === 'register' &&(
                        <>
                            <div className="auth-form-group">
                                <label className="auth-label">Email:</label>

                                <input
                                    className="auth-input"
                                    type="email"
                                    placeholder="Enter email"
                                    value={email}
                                    onChange={e=>setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="auth-form-group">
                                <label className="auth-label">Phone Number:</label>

                                <input
                                    className="auth-input"
                                    type="tel"
                                    placeholder="Enter phone number"
                                    value={number}
                                    onChange={e=>setNumber(e.target.value)}
                                    required
                                />
                            </div>
                        </>
                    )}

                    <div className="auth-form-group">
                        <label className="auth-label">Password:</label>

                        <input
                            className="auth-input"
                            type="password"
                            placeholder="Enter Password"
                            value={password}
                            onChange={e=>setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button className="auth-submit-btn">
                        {view === 'login'? 'SignIn' : 'Create Account'}
                    </button>

                </form>

                <div className="auth-footer">
                    <p>Welcome to RL-CUBE. Taste the difference!</p>
                </div>

            </div>

        </div>
    )
}

export default Authentication;
