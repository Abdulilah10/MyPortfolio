import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ token, children }) {
    if (!token) {
        return <Navigate to="/signin" replace />;
    }

    try {
        const payload = JSON.parse(
            atob(token.split(".")[1]
                .replace(/-/g, "+")
                .replace(/_/g, "/"))
        );

        if (!payload.exp || payload.exp * 1000 <= Date.now()) {
            return <Navigate to="/signin" replace />;
        }

    } catch {
        return <Navigate to="/signin" replace />;
    }

    return children;
}