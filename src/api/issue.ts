import axios from "axios";

export const getAllIssue = async () => {
    try {
        const response = await axios.get("/api/issue/all");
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
export const getIssueId = async (issueId: number) => {
    try {
        const response = await axios.get(`/api/issue/${issueId}`)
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
// export const putIssueId = async (issueId: number) => {
//     try {
//         const response = await axios.put(`/api/issue/${issueId}`)
//         if (response.status === 200) {
//             console.log(response.data)
//             return response.data.result
//         } else if (response.status !== 200) {
//             console.log(response.request.error);
//         }
//     } catch (error) {
//         console.error(error);
//     }
// }
export const deleteIssueId = async (issueId: number) => {
    try {
        const response = await axios.delete(`/api/issue/${issueId}`)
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