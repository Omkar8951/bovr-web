/* import type { ReactNode } from "react";

import { Navigate } from "react-router-dom";

import { useAuth } from "../../context/useAuth";

interface ProtectedRouteProps {

    children: ReactNode;

}

function ProtectedRoute({

    children

}: ProtectedRouteProps) {

    const { isAuthenticated } = useAuth();
    //console.log("ProtectedRoute:", isAuthenticated);

    if (!isAuthenticated) {

        return <Navigate to="/" replace />;

    }

    return children;

}

export default ProtectedRoute; */


import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

function ProtectedRoute() {

    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;