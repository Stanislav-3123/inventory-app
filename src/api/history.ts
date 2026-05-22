import axios from "axios";

export const getAllHistory = async () => {
    try {
        const response = await axios.get("/api/history/all");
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
export const getHistoryId = async (historyId: number) => {
    try {
        const response = await axios.get(`/api/history/${historyId}`)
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
export const putHistoryId = async (historyId: number) => {
    try {
        const response = await axios.put(`/api/history/${historyId}`)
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
export const getHistoryTreeId = async (historyId: number) => {
    try {
        const response = await axios.get(`/api//history/tree/${historyId}`)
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
export const getHistoryCreateQRId = async (uuid: number) => {
    try {
        const response = await axios.get(`/api/history/create-qr/${uuid}`)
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
export const getHistoryQRId = async (uuid: number) => {
    try {
        const response = await axios.get(`/api/history/find/${uuid}`)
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