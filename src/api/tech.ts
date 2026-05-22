import axios from "axios";

export const changeTechStatus = async (techId: number) => {
    try {
        const response = await axios.delete(`/api/tech/${techId}`);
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
export const getAllTech = async () => {
    try {
        const response = await axios.get("/api/tech/all");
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
export const getTechId = async (techId: number) => {
    try {
        const response = await axios.get(`/api/tech/${techId}`)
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
export const putTechId = async (techId: number) => {
    try {
        const response = await axios.put(`/api/tech/${techId}`)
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

