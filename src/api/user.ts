import axios from "axios";

export async function logout() {
    return fetch(`/api/user/logout`, {
        method: "POST",
        headers: {
            accept: "application/json",
            'Content-Type': 'application/x-www-form-urlencoded',
        },
    });
}

export async function login(username: string, password: string) {
    return fetch(`/api/user/login`, {
        method: "POST",
        headers: {
            accept: "application/json",
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({username: username, password: password})
    });
}

export const addNewUser = async (
    login: string,
    password: string,
    email: string,
    name: string,
    lastname: string,
    permission_id: number) => {
    try {
        const response = await axios.put(`/api/user/${JSON.stringify(
            {
                login: login,
                password: password,
                email: email, name: name,
                lastname: lastname,
                permission_id: permission_id
            })}`)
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
export const getUserProfile = async () => {
    try {
        const response = await axios.get(`/api/user/me`);
        if (response.status === 200) {
            return response.data.result;
        } else {
            console.log("Error fetching user data: ", response.status);
        }
    } catch (error) {
        console.error("Error: ", error);
        throw error;
    }
};
export const getAllUser = async () => {
    try {
        const response = await axios.get(`/api/user/all`)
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
export const getUserId = async (userId: number) => {
    try {
        const response = await axios.get(`/api/user/${userId}`)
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
export const putUserId = async (userId: number) => {
    try {
        const response = await axios.put(`/api/user/${userId}`)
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
export const deleteUserId = async (userId: number) => {
    try {
        const response = await axios.delete(`/api/user/${userId}`)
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


