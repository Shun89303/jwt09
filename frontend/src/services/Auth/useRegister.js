import useAccess from "../../contexts/Access/useAccess.js";
import useAuth from "../../contexts/Auth/useAuth.js";

const useRegister = (cleanUsername, cleanPassword) => {
    const { setHasAccess } = useAccess();
    const { setUsername, setPassword, setError } = useAuth();

    const fetchRegister = async () => {
        try {
            const res = await fetch('/api/auth/register', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: cleanUsername,
                    password: cleanPassword
                })
            }) 
    
            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error);
            }
    
            const data = await res.json();
            setHasAccess(true);
            setUsername('');
            setPassword('');
        } catch (error) {
            setError(error.message);
        }
    }
    fetchRegister();
}

export default useRegister;