import CommentSection from "../components/Content/CommentSection.jsx";
import useAccess from "../contexts/Access/useAccess.js";

const Website = () => {
    const { guest, hasAccess } = useAccess();
    
    return (
        <div>
            { (guest || hasAccess) && (
                <CommentSection />
            )}
        </div>
    )
}

export default Website;