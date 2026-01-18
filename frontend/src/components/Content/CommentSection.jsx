import useAccess from "../../contexts/Access/useAccess";

const CommentSection = () => {
    const { guest } = useAccess();
    return (
        <div>
            <input type="text" disabled={guest} placeholder="Enter Comment"/>
            <button disabled={guest}>Comment</button>
            <p>Example comment 1</p>
            <p>Example comment 2</p>
            <p>Example comment 3</p>
        </div>
    )
}

export default CommentSection;