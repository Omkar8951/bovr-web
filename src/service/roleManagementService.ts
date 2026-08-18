import api from "./api";
import type { RoleManagement } from "../types/RoleManagement";

export const fetchRoleManagementData = async (): Promise<RoleManagement> => {
    const response = await api.get("/fetchRoleManagementData");

    return response.data;
};

export const createRole = async (
    role: RoleManagement
): Promise<RoleManagement> => {

    const response = await api.post(
        "/createRole",
        role
    );

    return response.data;
};

export const fetchRoleSummary = async (): Promise<RoleManagement> => {
    const response = await api.get("/fetchRoleManagementSummary");

    return response.data;
};