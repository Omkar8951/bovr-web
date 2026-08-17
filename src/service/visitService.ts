import api from "./api";
import type { VisitDtls } from "../types/VisitDtls";

export const getVisitDtls = async(): Promise<VisitDtls[]>=>{
    const response = await api.get<VisitDtls[]>("fetchVisitDtls");
    return response.data;
};

export const getVisitDtlsByDate = async(
   request: VisitDtls
) : Promise<VisitDtls[]> =>{
    console.log(request);
    const  response = await api.post<VisitDtls[]>("fetchVisitDtlsByDate",request);
    return response.data;
};