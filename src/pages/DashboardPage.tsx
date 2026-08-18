import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function DashboardPage() {
    const { user, isAuthenticated } = useAuth();

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center">
                <h2>Dashboard</h2>

                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb mb-0">
                        <li className="breadcrumb-item">
                            <Link to="/visit-details">
                                Visit Details
                            </Link>
                        </li>
                        <li className="breadcrumb-item">
                            <Link to="/createRole">
                                Role Management
                            </Link>
                        </li>
                        <li className="breadcrumb-item">
                            <Link to="/roleManagementSummaryPage">
                                Role Management Summary
                            </Link>
                        </li>
                    </ol>
                </nav>
            </div>
            <hr />
            <h4>Welcome {user?.userName}</h4>
            <table className="table table-bordered">
                <tbody>

                    <tr>
                        <th>User Id</th>
                        <td> {user?.userId}</td>
                    </tr>
                    <tr>
                        <th>Name</th>
                        <td> {user?.userName}</td>
                    </tr>
                    <tr>
                        <th>Email</th>
                        <td> {user?.emailId}</td>
                    </tr>
                    <tr>
                        <th>Status</th>

                        <td>

                            {isAuthenticated
                                ? "Authenticated"
                                : "Not Authenticated"}

                        </td>

                    </tr>

                </tbody>
            </table>
        </div>

    );
}
export default DashboardPage;