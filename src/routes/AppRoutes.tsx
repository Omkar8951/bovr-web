import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import VisitDetailsPage from "../pages/VisitDetailsPage";
import CreateRolePage from "../pages/RoleManagement/CreateRolePage";

function AppRoutes() {
    return (
        <BrowserRouter basename="/bovr-web">
            <Routes>
                <Route
                    path="/"
                    element={<LoginPage />} />
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>

                            <DashboardPage />

                        </ProtectedRoute>
                    } />
                <Route
                    path="/visit-details"
                    element={
                        <ProtectedRoute>
                            <VisitDetailsPage />
                        </ProtectedRoute>
                    } />
                <Route
                    path="/createRole"
                    element={
                        <ProtectedRoute>
                            <CreateRolePage />
                        </ProtectedRoute>
                    } />
            </Routes>
        </BrowserRouter>
    )
}
export default AppRoutes;