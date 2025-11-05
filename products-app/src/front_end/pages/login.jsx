import React, {useState} from 'react';
import '../styles.css'
import {Link} from 'react-router-dom';

function LoginPage(){
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
    }

    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={handleLogin} className="form-group">
                <div>
                    <label>Username: </label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Please enter your username"
                    ></input>
                </div>

                <div>
                    <label>Password:</label>
                    <input
                        type="text"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Please enter your password"
                    ></input>
                </div>

                <Link to="/homepage">
                    <button> Login</button>
                </Link>
            </form>

            <h2> Type in login information and click login</h2>
        </div>
    )
}

export default LoginPage;