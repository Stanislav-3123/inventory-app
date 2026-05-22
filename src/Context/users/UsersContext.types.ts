import {ReactNode} from "react";
import {HistoryType} from "../history/HistoryContext.types.ts";

export interface ChildrenPropsType {
    children: ReactNode;
}

// export type SelectedUserType = {
//     "id": number
//     "login": string
//     "email": string
//     "password": string,
//     "name": string,
//     "lastname": string,
//     "permission": {
//         "title": string,
//         "id": number
//     },
//     "departament": {
//         "title": string,
//         "id": number
//     },
//     "histories_owner": [
//         {
//             "id": number,
//             "info": string
//         },
//         {
//             "id": number,
//             "info": string
//         },
//         {
//             "id": number,
//             "info": string
//         }
//     ],
//     "issues": [],
//     "is_active": boolean,
//     "is_delete": boolean
// }
export type UsersContextType = {
    autoSetActiveProfile: (user: ProfileType) => void
    activeProfile: ProfileType | null
    handleSetFilteredUsers: () => void
    handleSelectUser: (userId: number | undefined) => void
    selectedUser: UserType
    currentStatusFilter: string
    handleSetDepartmentFilter: (filter: string) => void
    currentDepartmentFilter: string
    handleSetStatusFilter: (filter: string) => void
    filteredUsers: UserType[] | []
    handleSetAllDepartments: () => Promise<void>
    allDepartments: DepartmentType[]
    allUsers: UserType[]
    userList: UserType[]
    handleRefreshUsers: () => void
    handleSetUsersList: () => void
    handleGetAllUsers: () => void
    newUser: NewUserType
    activeUser: ProfileType
    handleSetAllUsers: () => void
};
export type ProfileType = {
    "id": number
    "login": string
    "email": string
    "name": string
    "lastname": string
    "permission": string
    "departament_id": number
    "departament": string
    "histories_owner": HistoryType[] | []
    "is_active": boolean
}
export type UserType = {
    "id": number,
    "login": string,
    "email": string,
    "password"?: string
    "telegram_id"?: string
    "name": string,
    "lastname": string,
    "permission": string,
    "departament": string,
    "is_active": boolean,
    "histories_owner": {
        "id": number,
        "tech": string,
        "serial_num": string,
        "status": string,
        "status_id": number,
        "owner_id": number
    }[] | []
};
export type DepartmentType = {
    id: number;
    title: string;
};
export type NewUserType = {
    login: string
    password: string
    email: string
    name: string
    lastname: string
    permission_id: number
    is_active: true
} 