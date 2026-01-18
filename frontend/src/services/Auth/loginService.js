const loginService = async (cleanUsername, cleanPassword, setJWT, setHasAccess, setUsername, setPassword, setError) => {
    try {
        const res = await fetch('/api/auth/login', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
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
        setJWT(data.token);
        setHasAccess(true);
        setUsername('');
        setPassword('');
    } catch (error) {
        setError(error.message);
    }
}

export default loginService;