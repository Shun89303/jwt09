import registerService from '../../services/Auth/registerService.js';
import loginService from '../../services/Auth/loginService.js';
import { useState } from "react";
import { AuthContext } from "./AuthContext.js";
import useAccess from '../Access/useAccess.js';

const AuthProvider = ({ children }) => {
    const [ username, setUsername ] = useState('');
    const [ password, setPassword ] = useState('');
    const [ error, setError ] = useState(null);
    const [ jwt, setJWT ] = useState(localStorage.getItem("jwt") || null);
    const { setHasAccess } = useAccess();

    const handleRegister = async () => {
        setError(null);

        const cleanUsername = username.trim();
        const cleanPassword = password.trim();

        if (!cleanUsername || !cleanPassword) {
            setError("Invalid Username/Password");
            return;
        }

        await registerService(cleanUsername, cleanPassword, setHasAccess, setUsername, setPassword, setError);
    }

    const handleLogin = async () => {
        setError(null);

        const cleanUsername = username.trim();
        const cleanPassword = password.trim();

        if (!cleanUsername || !cleanPassword) {
            setError("Invalid Username/Password");
            return;
        }

        await loginService(cleanUsername, cleanPassword, setJWT, setHasAccess, setUsername, setPassword, setError);
    }

    const value = {
        username, setUsername,
        password, setPassword,
        handleRegister, handleLogin,
        error, setError,
        jwt, setJWT
    }

    return (
        <AuthContext.Provider value={value}>
            { children }
        </AuthContext.Provider>
    )
}

export default AuthProvider;