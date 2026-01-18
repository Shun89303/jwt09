import AuthGate from '../components/Auth/AuthGate.jsx';
import AccessChoice from '../components/Access/AccessChoice.jsx';
import useAccess from '../contexts/Access/useAccess.js';
import useAuth from '../contexts/Auth/useAuth.js';

const Auth = () => {
    const { guest, auth, hasAccess } = useAccess();
    const { error } = useAuth();

    return (
        <div>
            { (!guest && !auth) && (
                <AccessChoice />
            )}

            { (auth && !hasAccess) && (
                <AuthGate />
            )}
            
            { (error && !hasAccess) && (
                <p>{error}</p>
            )}
        </div>
    )
}

export default Auth;