import { useState, useEffect } from "react";

import Select from "react-select";
import {
    fetchRoleManagementData,
    createRole
} from "../../service/roleManagementService";

import type { RoleManagement } from "../../types/RoleManagement";
function CreateRolePage() {
    const [recordId, setRecordId] = useState("");
    const [roleName, setRoleName] = useState("");
    const [positionName, setPositionName] = useState("");
    const [vertical, setVertical] = useState("");
    const [remarks, setRemarks] = useState("");

    const [roleData, setRoleData] = useState<RoleManagement>({
        recordId: "",
        roleName: "",
        positionNameList: [],
        verticalNameList: [],
        remarks: "",
    });

    const [positionNameList, setPositionNameList] = useState<string[]>([]);
    const [verticalNameList, setVerticalNameList] = useState<string[]>([]);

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


    const handleSubmit = async () => {
        const role: RoleManagement = {
            recordId: recordId,
            roleName: roleName,
            positionName: positionName,
            vertical: vertical,
            remarks: remarks
        };
        try {
            const response = await createRole(role);
            console.log("Role created successfully", response);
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
                                            <label>Role Name</label>
                                            <input id="roleName" type="text"
                                                className="form-control" value={roleName}
                                                onChange={(e) => setRoleName(e.target.value)} placeholder="Role Name" />
                                        </div>
                                    </div>
                                </div>

                                <br></br>

                                <div className="row">
                                    <div className="col-sm-6">
                                        <div className="form-group">
                                            <label>Position Name</label>
                                            <Select
                                                options={positionOptions}
                                                value={
                                                    positionOptions.find(
                                                        option => option.value === positionName
                                                    ) ?? null
                                                }
                                                onChange={(option) => {
                                                    setPositionName(option?.value ?? "");
                                                }}
                                                placeholder="Select Position"
                                                isClearable
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="form-group">
                                            <label>Vertical</label>
                                            <Select
                                                options={verticalOptions}
                                                value={
                                                    verticalOptions.find(
                                                        option => option.value === vertical
                                                    ) ?? null
                                                }
                                                onChange={(option) => {
                                                    setVertical(option?.value ?? "");
                                                }}
                                                placeholder="Select Vertical"
                                                isClearable
                                            />
                                        </div>
                                    </div>
                                </div>

                                <br></br>

                                <div className="row">
                                    <div className="col-sm-12">
                                        <div className="form-group">
                                            <label>Remarks</label>
                                            <textarea id="remarks"
                                                className="form-control" value={remarks}
                                                onChange={(e) => setRemarks(e.target.value)} placeholder="Remarks" />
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