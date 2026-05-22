import {UserType} from "../users/UsersContext.types.ts";

export const getUserById = (allUsers: UserType[], userId: number) => {
    return  allUsers.find(user => user.id === userId)
}