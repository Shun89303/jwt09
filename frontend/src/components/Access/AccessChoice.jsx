import useAccess from "../../contexts/Access/useAccess.js";

const AccessChoice = () => {
    const { handleGuest, handleAuth } = useAccess();
    return (
        <div>
            <button onClick={handleGuest}>
                Guest
            </button>
            <button onClick={handleAuth}>
                Login
            </button>
        </div>
    )
}

export default AccessChoice;