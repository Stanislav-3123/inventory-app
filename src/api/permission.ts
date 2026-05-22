import axios from "axios";

export const getAllPermission = async () => {
    try {
        const response = await axios.get("/api/permission/all");
        if (response.status === 200) {
            console.log(response.data)
            return response.data.result
        } else if (response.status !== 200) {
            console.log(response.request.error);
        }
    } catch (error) {
        console.error(error);
    }
}
export const getPermissionId = async (permissionId: number) => {
    try {
        const response = await axios.get(`/api/permission/${permissionId}`)
        if (response.status === 200) {
            console.log(response.data)
            return response.data.result
        } else if (response.status !== 200) {
            console.log(response.request.error);
        }
    } catch (error) {
        console.error(error);
    }
}
export const putPermissionId = async (permissionId: number) => {
    try {
        const response = await axios.put(`/api/permission/${permissionId}`)
        if (response.status === 200) {
            console.log(response.data)
            return response.data.result
        } else if (response.status !== 200) {
            console.log(response.request.error);
        }
    } catch (error) {
        console.error(error);
    }
}
export const deletePermissionId = async (permissionId: number) => {
    try {
        const response = await axios.delete(`/api/permission/${permissionId}`)
        if (response.status === 200) {
            console.log(response.data)
            return response.data.result
        } else if (response.status !== 200) {
            console.log(response.request.error);
        }
    } catch (error) {
        console.error(error);
    }
}