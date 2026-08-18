import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import VisitDetailsPage from "../pages/VisitDetailsPage";
import CreateRolePage from "../pages/RoleManagement/CreateRolePage";
import RoleSummaryPage from "../pages/RoleManagement/RoleSummaryPage";

function AppRoutes() {
    return (
        <BrowserRouter basename="/bovr-web">
            <Routes>

                {/* Public route */}
                <Route
                    path="/"
                    element={<LoginPage />}
                />

                {/* All routes below this are protected */}
                <Route element={<ProtectedRoute />}>

                    <Route
                        path="/dashboard"
                        element={<DashboardPage />}
                    />

                    <Route
                        path="/visit-details"
                        element={<VisitDetailsPage />}
                    />

                    <Route
                        path="/createRole"
                        element={<CreateRolePage />}
                    />

                    <Route
                        path="/roleManagementSummaryPage"
                        element={<RoleSummaryPage />}
                    />

                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;