const registerService = async (cleanUsername, cleanPassword, setHasAccess, setUsername, setPassword, setError) => {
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

export default registerService;