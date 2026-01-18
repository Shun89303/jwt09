import { useContext } from "react";
import { AccessContext } from "./AccessContext.js";

const useAccess = () => {
    const context = useContext(AccessContext);

    if (context === null) {
        throw new Error("useAccess must be used inside AccessProvider");
    }

    return context;
};

export default useAccess;