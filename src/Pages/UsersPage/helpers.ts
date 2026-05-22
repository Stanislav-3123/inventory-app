import axios from "axios";

export const getAllUsers = async () => {
    try {
        const response = await axios.get("/api/user/all");
        if (response.status === 200) {
            console.log(response.data);
            return response.data
        }
    } catch (error) {
        console.error(error);
    }
}

