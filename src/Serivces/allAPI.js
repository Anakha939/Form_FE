import axiosConfig from "./AxiosConfig";
import { BaseUrl } from "./BaseURL";

export const addFormAPI=async(reqBody)=>{
    return await axiosConfig('post',`${BaseUrl}/fromDatas`,reqBody)
}

export const getFormAPI=async()=>{
    return axiosConfig('get',`${BaseUrl}/fromDatas`,"")
}

export const deleteFormAPI =async(id)=>{
    return await axiosConfig('delete',`${BaseUrl}/fromDatas/${id}`,{})
}

export const editFormAPI =async(id,reqBody)=>{
    return await axiosConfig('put',`${BaseUrl}/fromDatas/${id}`,reqBody)
}