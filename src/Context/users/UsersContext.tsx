import * as React from "react";
import {createContext, useState} from "react";
import {
    ChildrenPropsType,
    DepartmentType,
    NewUserType,
    ProfileType,
    UsersContextType,
    UserType,
} from "./UsersContext.types.ts";
import {getAllUser} from "../../api/user.ts"
import {getAllDepartamen} from "../../api/departament.ts"

const UsersContext = createContext<UsersContextType | null>(null);
const UsersContextProvider: React.FC<{ children: React.ReactNode }> = ({children}: ChildrenPropsType) => {
    const [allUsers, setAllUsers] = useState<UserType[]>([
        {
            "id": 1,
            "login": "admin",
            "email": "user@example.com",
            "name": "Павел",
            "lastname": "Резван",
            "permission": "Ад",
            "departament": "Служба персонала",
            "is_active": true,
            "histories_owner": [
                {
                    "id": 3,
                    "tech": "ASUS Vivobook",
                    "serial_num": "K87 RGB",
                    "status": "Закреплено",
                    "status_id": 2,
                    "owner_id": 3
                },
                {
                    "id": 9,
                    "tech": "ASUS Vivobook",
                    "serial_num": "made iin china",
                    "status": "Закреплено",
                    "status_id": 2,
                    "owner_id": 9
                },
                {
                    "id": 11,
                    "tech": "Клавиатура механическая",
                    "serial_num": "RGB",
                    "status": "Закреплено",
                    "status_id": 2,
                    "owner_id": 11
                }
            ]
        },
        {
            "id": 2,
            "login": "accountant",
            "email": "test@test.com",
            "name": "БУХ",
            "lastname": "галтер",
            "permission": "Бух",
            "departament": "Служба персонала",
            "is_active": true,
            "histories_owner": []
        },
        {
            "id": 4,
            "login": "test",
            "email": "test12341@example.com",
            "name": "test",
            "lastname": "test",
            "permission": "Ад",
            "departament": "Служба персонала",
            "is_active": true,
            "histories_owner": []
        },
        {
            "id": 3,
            "login": "user",
            "email": "test@test.com",
            "name": "Конь",
            "lastname": "Як",
            "permission": "user",
            "departament": "Служба персонала",
            "is_active": true,
            "histories_owner": []
        }
    ])
    const [activeProfile, setActiveProfile] = useState<ProfileType | null>(null)
    const [selectedUser, setSelectedUser] = useState<UserType>({
        "id": 1,
        "login": "admin",
        "email": "user@example.com",
        "name": "Павел",
        "lastname": "Резван",
        "permission": "Ад",
        "departament": "Служба персонала",
        "is_active": true,
        "histories_owner": [
            {
                "id": 3,
                "tech": "ASUS Vivobook",
                "serial_num": "K87 RGB",
                "status": "Закреплено",
                "status_id": 2,
                "owner_id": 3
            },
            {
                "id": 9,
                "tech": "ASUS Vivobook",
                "serial_num": "made iin china",
                "status": "Закреплено",
                "status_id": 2,
                "owner_id": 9
            },
            {
                "id": 11,
                "tech": "Клавиатура механическая",
                "serial_num": "RGB",
                "status": "Закреплено",
                "status_id": 2,
                "owner_id": 11
            }
        ]
    })
    const [userList, setUserList] = useState<UserType[] | []>(allUsers)
    const [allDepartments, setAllDepartments] = useState<DepartmentType[]>([
        {
            "title": "Все",
            "id": 0
        },
        {
            "title": "Служба персонала",
            "id": 1
        },
        {
            "title": "Финансово-экономическая служба",
            "id": 2
        },
        {
            "title": "ИТ Отдел",
            "id": 3
        },
        {
            "title": "Юридический отдел",
            "id": 4
        },
        {
            "title": "ВД 40",
            "id": 5
        }
    ])
    const [activeUser, setActiveUser] = useState<ProfileType>({
        "id": 4,
        "login": "test",
        "email": "test12341@example.com",
        "name": "test",
        "lastname": "test",
        "permission": "Ад",
        "departament_id": 1,
        "departament": "Служба персонала",
        "histories_owner": [],
        "is_active": true
    })
    const [filteredUsers, setFilteredUsers] = useState<UserType[] | []>(allUsers)
    const [currentStatusFilter, setCurrentStatusFilter] = useState<string>("Все")
    const [currentDepartmentFilter, setCurrentDepartmentFilter] = useState<string>("Все")
    const handleSetAllUsers = () => getAllUser().then((value: UserType[]) => setAllUsers(value))
    const handleRefreshUsers = () => setAllUsers(userList)
    const handleSetAllDepartments = () => getAllDepartamen().then((value) => setAllDepartments(value))
    const handleSetFilteredUsers = () => setFilteredUsers(allUsers)
    const autoSetActiveProfile = (user: ProfileType) => {
        setActiveProfile(user);
    }
    const handleSetUsersList = () => {
        setUserList(allUsers)
        setActiveUser({
            "id": 4,
            "login": "test",
            "email": "test12341@example.com",
            "name": "test",
            "lastname": "test",
            "permission": "Ад",
            "departament_id": 1,
            "departament": "Служба персонала",
            "histories_owner": [],
            "is_active": true
        })
    }
    const newUser: NewUserType = {
        login: "string",
        email: "string",
        name: "string",
        password: "string",
        lastname: "string",
        permission_id: 0,
        is_active: true,
    }
    const handleSelectUser = (userId: number | undefined) => {
        const user: UserType | undefined = allUsers.find(user => user.id === userId)
        if (user) {
            setSelectedUser(user)
        }
    }
    const handleGetAllUsers = () => {
        try {
            getAllUser().then(() => {
            });
        } catch (error) {
            alert("failed to get all user");
        }
        return;
    }
    const handleSetStatusFilter = (status: string) => {
        setCurrentStatusFilter(status)
        if (status === "Все") {
            setCurrentDepartmentFilter("Все")
            setFilteredUsers(allUsers)
        } else if (status === "Работает") {
            const newStatusFilteredUsers: UserType[] = allUsers.filter(user => user.is_active)
            setFilteredUsers(newStatusFilteredUsers)
        } else if (status === "Не работает") {
            const newStatusFilteredUsers: UserType[] = allUsers.filter(user => !user.is_active)
            setFilteredUsers(newStatusFilteredUsers)
        }
    }
    const handleSetDepartmentFilter = (filter: string) => {
        setCurrentDepartmentFilter(filter)
        if (filter === "Все") {
            setFilteredUsers(allUsers)
        } else if (filter === "ВД 40") {
            const newDepartmentFilteredUsers: UserType[] = allUsers.filter(user => user.departament === "ВД 40")
            setFilteredUsers(newDepartmentFilteredUsers)
        } else if (filter === "Юридический отдел") {
            const newDepartmentFilteredUsers: UserType[] = allUsers.filter(user => user.departament === "Юридический отдел")
            setFilteredUsers(newDepartmentFilteredUsers)
        } else if (filter === "Финансово-экономическая служба") {
            const newDepartmentFilteredUsers: UserType[] = allUsers.filter(user => user.departament === "Финансово-экономическая служба")
            setFilteredUsers(newDepartmentFilteredUsers)
        } else if (filter === "ИТ Отдел") {
            const newDepartmentFilteredUsers: UserType[] = allUsers.filter(user => user.departament === "ИТ Отдел")
            setFilteredUsers(newDepartmentFilteredUsers)
        } else if (filter === "Служба персонала") {
            const newDepartmentFilteredUsers: UserType[] = allUsers.filter(user => user.departament === "Служба персонала")
            setFilteredUsers(newDepartmentFilteredUsers)
        }
    }
    return <UsersContext.Provider
        value={{
            autoSetActiveProfile,
            activeProfile,
            handleSetFilteredUsers,
            handleSelectUser,
            selectedUser,
            currentStatusFilter,
            handleSetDepartmentFilter,
            currentDepartmentFilter,
            handleSetStatusFilter,
            filteredUsers,
            handleSetAllDepartments,
            allDepartments,
            allUsers,
            userList,
            handleRefreshUsers,
            handleSetUsersList,
            handleSetAllUsers,
            handleGetAllUsers,
            newUser,
            activeUser,
        }}>{children}</UsersContext.Provider>
}

export {UsersContext, UsersContextProvider}
