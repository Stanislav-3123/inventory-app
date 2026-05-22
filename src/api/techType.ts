import axios from "axios";

export const getAllTypes = async () => {
    try {
        const response = await axios.get("/api/type/all");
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
export const getTypeId = async (typeId: number) => {
    try {
        const response = await axios.get(`/api/type/${typeId}`)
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
export const putTypeId = async (typeId: number) => {
    try {
        const response = await axios.put(`/api/type/${typeId}`)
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
export const deleteTypeId = async (typeId: number) => {
    try {
        const response = await axios.delete(`/api/type/${typeId}`)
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