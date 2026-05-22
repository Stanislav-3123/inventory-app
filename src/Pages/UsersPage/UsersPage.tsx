// Главная страница пользователей
// День, когда разработка разделилась на до и после
// это было так давно...
import "./usersPage.css";
import UsersPageTitle from "./moleculs/UsersPageTitle.tsx";
import {useContext, useEffect} from "react";
import {UsersContext} from "../../Context/users/UsersContext.tsx";
import {UsersContextType} from "../../Context/users/UsersContext.types.ts";
import {UsersList} from "./organizms/UsersList.tsx";
import {UsersFiltersBlock} from "./organizms/UsersFiltersBlock.tsx";

export const UsersPage = () => {
    const {filteredUsers, handleSetAllUsers} = useContext(UsersContext) as UsersContextType
    useEffect(() => {
        handleSetAllUsers()
    }, []);
    return <div className="users_page">
        <UsersPageTitle usersCount={filteredUsers.length}/>
        <UsersFiltersBlock/>
        <UsersList/>
    </div>
}


