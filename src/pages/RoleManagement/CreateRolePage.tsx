import { useState, useEffect } from "react";
import { useAuth } from "../../context/useAuth";
import { useNavigate } from "react-router-dom";

import Select from "react-select";
import {
    fetchRoleManagementData,
    createRole
} from "../../service/roleManagementService";

import type { RoleManagement } from "../../types/RoleManagement";
function CreateRolePage() {
    const { user } = useAuth();
    const [recordId, setRecordId] = useState("");
    const [roleName, setRoleName] = useState("");
    const [positionName, setPositionName] = useState("");
    // const [vertical, setVertical] = useState("");
    const [remarks, setRemarks] = useState("");
    const [selectedVertical, setSelectedVertical] = useState<string[]>([]);

    const navigate = useNavigate();

    const [roleData, setRoleData] = useState<RoleManagement>({
        recordId: "",
        roleName: "",
        positionNameList: [],
        verticalNameList: [],
        remarks: "",
        makerId: "",
    });


    const positionOptions =
        roleData.positionNameList?.map((position) => ({
            value: position,
            label: position,
        })) ?? [];

    const verticalOptions =
        roleData.verticalNameList?.map((vertical) => ({
            value: vertical,
            label: vertical,
        })) ?? [];

    //fetching the Role Data
    useEffect(() => {
        const loadRoleData = async () => {
            try {
                const data = await fetchRoleManagementData();
                setRoleData(data);
            } catch (error) {
                console.error("Failed to load role management data", error);
            }
        };
        void loadRoleData();

    }, []);

    const [errors, setErrors] = useState({
        roleName: "",
        positionName: "",
        vertical: "",
        remarks: ""
    });

    const validateForm = (): boolean => {
        const newErrors = {
            roleName: "",
            positionName: "",
            vertical: "",
            remarks: ""
        };

        let isValid = true;

        if (!roleName.trim()) {
            newErrors.roleName = "Role Name is required.";
            isValid = false;
        }

        if (!positionName.trim()) {
            newErrors.positionName = "Position Name is required.";
            isValid = false;
        }

        if (selectedVertical.length === 0) {
            newErrors.vertical = "Please select at least one Vertical.";
            isValid = false;
        }

        if (!remarks.trim()) {
            newErrors.remarks = "Remarks is required.";
            isValid = false;
        }

        setErrors(newErrors);

        return isValid;
    };

    const handleSubmit = async () => {

        if (!validateForm()) {
            return;
        }

        const role: RoleManagement = {
            recordId: roleData.recordId,
            roleName: roleName,
            positionName: positionName,
            selectedVertical: selectedVertical,
            remarks: remarks,
            makerId: user?.userId
        };
        try {
            await createRole(role);

            navigate("/roleManagementSummaryPage", {
                state: {
                    successMessage: "Role created successfully."
                }
            });
        } catch (error) {
            console.error("Failed to create role", error);
        }
    };

    return (
        <div className="wrapper">
            <div className="content-wrapper">

                <div className="content-header">
                    <h4>Create Role</h4>
                </div>

                <div className="content">
                    <div className="container-fluid">
                        <div className="card">
                            <div className="card-header">
                                Create
                            </div>

                            <div className="card-body">
                                <div className="row">
                                    <div className="col-sm-6">
                                        <div className="form-group">
                                            <label>Record Id</label>
                                            <input
                                                id="recordId"
                                                type="text"
                                                className="form-control"
                                                value={roleData.recordId}
                                                readOnly
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="form-group">
                                            <label>Role Name <code>*</code></label>
                                            <input
                                                id="roleName"
                                                type="text"
                                                className="form-control"
                                                value={roleName}
                                                onChange={(e) => {
                                                    setRoleName(e.target.value);

                                                    if (e.target.value.trim()) {
                                                        setErrors(prev => ({
                                                            ...prev,
                                                            roleName: ""
                                                        }));
                                                    }
                                                }}
                                                placeholder="Role Name"
                                            />

                                            {errors.roleName && (
                                                <div className="text-danger">
                                                    {errors.roleName}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <br></br>

                                <div className="row">
                                    <div className="col-sm-6">
                                        <div className="form-group">
                                            <label>Position Name <code>*</code></label>
                                            <Select
                                                options={positionOptions}
                                                value={
                                                    positionOptions.find(
                                                        option => option.value === positionName
                                                    ) ?? null
                                                }
                                                onChange={(option) => {
                                                    setPositionName(option?.value ?? "");

                                                    if (option?.value) {
                                                        setErrors(prev => ({
                                                            ...prev,
                                                            positionName: ""
                                                        }));
                                                    }
                                                }}
                                                placeholder="Select Position"
                                                isClearable
                                            />

                                            {errors.positionName && (
                                                <div className="text-danger">
                                                    {errors.positionName}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="form-group">
                                            <label>Vertical <code>*</code></label>
                                            <Select
                                                options={verticalOptions}
                                                value={verticalOptions.filter(
                                                    option => selectedVertical.includes(option.value)
                                                )}
                                                onChange={(options) => {
                                                    setSelectedVertical(
                                                        options.map(option => option.value)
                                                    );

                                                    if (options.length > 0) {
                                                        setErrors(prev => ({
                                                            ...prev,
                                                            vertical: ""
                                                        }));
                                                    }
                                                }}
                                                placeholder="Select Vertical"
                                                isMulti
                                                isClearable
                                            />

                                            {errors.vertical && (
                                                <div className="text-danger">
                                                    {errors.vertical}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <br></br>

                                <div className="row">
                                    <div className="col-sm-12">
                                        <div className="form-group">
                                            <label>Remarks <code>*</code></label>
                                            <textarea
                                                id="remarks"
                                                className="form-control"
                                                value={remarks}
                                                onChange={(e) => {
                                                    setRemarks(e.target.value);

                                                    if (e.target.value.trim()) {
                                                        setErrors(prev => ({
                                                            ...prev,
                                                            remarks: ""
                                                        }));
                                                    }
                                                }}
                                                placeholder="Remarks"
                                            />

                                            {errors.remarks && (
                                                <div className="text-danger">
                                                    {errors.remarks}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="col-md-3">
                                    <label> &nbsp;</label>
                                    <h3>
                                        <button type="button" className="btn btn-sm btn-success mt-n2"
                                            id="submitRole" onClick={handleSubmit}
                                        >
                                            <em className="fas fa-search"></em> Submit
                                        </button>
                                    </h3>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
};
export default CreateRolePage;