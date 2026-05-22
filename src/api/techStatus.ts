import axios from "axios";

export const getAllStatus = async () => {
    try {
        const response = await axios.get("/api/status/all");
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

export const getStatusId = async (statusId: number) => {
    try {
        const response = await axios.get(`/api/status/${statusId}`)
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

export const putStatusId = async (statusId: number) => {
    try {
        const response = await axios.put(`/api/status/${statusId}`)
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

export const deleteStatusId = async (statusId: number) => {
    try {
        const response = await axios.delete(`/api/status/${statusId}`)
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