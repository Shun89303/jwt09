import { useState } from "react";
import { AccessContext } from "./AccessContext.js";

const AccessProvider = ({ children }) => {
    const [ guest, setGuest ] = useState(false);
    const [ auth, setAuth ] = useState(false);
    const [ hasAccess, setHasAccess ] = useState(false);

    const handleGuest = () => {
        setGuest(!guest);
    }

    const handleAuth = () => {
        setAuth(!auth);
    }

    const value = {
        guest, setGuest, handleGuest,
        auth, setAuth, handleAuth,
        hasAccess, setHasAccess
    };

    return (
        <AccessContext.Provider value={value}>
            { children }
        </AccessContext.Provider>
    )
}

export default AccessProvider;