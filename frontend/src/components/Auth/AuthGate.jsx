import useAuth from '../../contexts/Auth/useAuth.js';

const AuthGate = () => {
    const { username, setUsername, password, setPassword } = useAuth();
    const { handleRegister, handleLogin } = useAuth();
    return (
        <div>
            <input 
                type="text" 
                placeholder='Enter username'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            
            />
            <input 
                type="password" 
                placeholder='Enter password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            
            />
            <button onClick={handleRegister}>
                Register
            </button>
            <button onClick={handleLogin}>
                Login
            </button>
        </div>
    )
}

export default AuthGate;