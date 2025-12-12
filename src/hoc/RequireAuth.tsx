import react from "react";
import { Navigate, useLocation } from "react-router-dom";

export function RequireAuth({ children }: any) {
	const location = useLocation();
	const token = localStorage.getItem("access_token");

	if (!token) {
		return <Navigate to='/login' state={{ from: location }} />;
	}
	return children;
}
