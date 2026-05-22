import axios from "axios";

export const getAllDepartamen = async () => {
    try {
        const response = await axios.get("/api/departament/all");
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
export const getDepartamenId = async (departamentId: number) => {
    try {
        const response = await axios.get(`/api/departament/${departamentId}`)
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
export const putDepartamenId = async (departamentId: number) => {
    try {
        const response = await axios.put(`/api/departament/${departamentId}`)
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
export const deleteDepartamentId = async (departamentId: number) => {
    try {
        const response = await axios.delete(`/api/departament/${departamentId}`)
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
