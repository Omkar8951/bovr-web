import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import type { RoleManagement } from "../../types/RoleManagement";

import { fetchRoleSummary } from "../../service/roleManagementService";
function RoleSummaryPage() {

    const [summaryData, setSummaryData] = useState<RoleManagement | null>(null);

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const successMessage = location.state?.successMessage;

        if (successMessage) {
            toast.success(successMessage);

            navigate(location.pathname, {
                replace: true,
                state: {}
            });
        }
    }, [location, navigate]);

    const formatDate = (date?: string) => {
        if (!date) return "";

        const parsedDate = new Date(date);

        const day = String(parsedDate.getDate()).padStart(2, "0");
        const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
        const year = parsedDate.getFullYear();

        return `${day}-${month}-${year}`;
    };

    useEffect(() => {
        const loadSummary = async () => {
            try {
                const data = await fetchRoleSummary();

                setSummaryData(data);
                //console.log(data);
            } catch (error) {
                console.error("Failed to load role summary", error);
            }
        };

        void loadSummary();
    }, []);

    return (
        <div className="wrapper">
            <div className="content-wrapper">
                <div className="content-header">
                    <h4>Role Management Summary</h4>
                </div>

                <div className="content">
                    <div className="container-fluid">
                        <div className="card">
                            <div className="card-header">
                                Summary
                            </div>
                            <div className="card-body">
                                <div className="row">
                                    <table className="table table-head-fixed table-bordered table-striped text-capitalize">
                                        <thead>
                                            <tr>
                                                <th>Record Id</th>
                                                <th>Position Name</th>
                                                <th>Vertical Name</th>
                                                <th>Role Name</th>
                                                <th>Status</th>
                                                <th>Maker Id</th>
                                                <th>Maker Timestamp</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {summaryData?.roleList?.map((role) => (
                                                <tr key={role.recordId}>
                                                    <td>{role.recordId}</td>
                                                    <td>{role.positionName}</td>
                                                    <td>{role.verticalName}</td>
                                                    <td>{role.roleId}</td>
                                                    <td>{role.status}</td>
                                                    <td>{role.makerId}</td>
                                                    <td>{formatDate(role.makerTimestamp)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
};
export default RoleSummaryPage;