import type {RolePositionVerticalMapper} from "../types/RolePositionVerticalMapper";
export interface RoleManagement{
    recordId?: string;
    roleName?: string;
    positionNameList?: string[];
    verticalNameList?: string[];
    remarks?: string;
    positionName?: string;
    vertical?: string;
    makerId?: string;
    selectedVertical?: string[];
    roleList?: RolePositionVerticalMapper[];

}