import React from 'react'
import { protectedRouteStyles as s } from '../assets/dummyStyles'
// import { useAuthProvider } from './authContext'
import { useAuth } from './authContext'
// import { useAuth } from './authContext'
import { useLocation , Navigate , Outlet} from 'react-router-dom'

function ProtectedRoutes({allowedRole}) {
    const {currentUser, ready} = useAuth();
    const location = useLocation();

    if(!ready) {
        console.log("Protected Route: Auth not ready yet");
        return(
            <div className={s.loadingContainer}>
                <div className={s.loadingCard}>
                    Loading your library workspace...
                </div>
            </div>
        );
    }

    if(!currentUser) {
        const hasToken = localStorage.getItem("library-auth-token");
        console.log(
            "Protected Route: No currentUser. HasToken:",
            !!hasToken,
            "AllowedRole:",
            allowedRole,
        );
        if(hasToken) {
            return(
                <div className={s.loadingContainer}>
                    <div className={s.loadingCard}>
                        Synching your workspace...
                    </div>
                </div>
            );
        }

        return <Navigate to="/login" replace state={{ from: location.pathname}} />
    }

    console.log("Protected Route: CurrentUser",
        currentUser.role,
        "AllowedRole:",
        allowedRole,
    );

    if(currentUser.role !== allowedRole) {
        console.warn("ProtectedRoute : Role mismatch! Redirecting to login");
        return (
            <Navigate 
            to="/login"
            replace
            state={{
            from: location.pathname
        }}
        />
    );
    }

    console.log("ProtectedRoutes: Access Granted");

    return <Outlet/>;
};

export default ProtectedRoutes
