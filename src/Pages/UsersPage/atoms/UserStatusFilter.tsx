import {UsersContextType} from "../../../Context/users/UsersContext.types.ts";
import {useContext} from "react";
import {UsersContext} from "../../../Context/users/UsersContext.tsx";

type UserStatusFilterPropsType = {
    filter: string
    title: string
}
export const UserStatusFilter = ({filter, title}: UserStatusFilterPropsType) => {
    const  {handleSetStatusFilter} = useContext(UsersContext) as UsersContextType
    return <div
        onClick={() => handleSetStatusFilter(title)}
        className={filter === title ? "users_status_filter_active" : "users_status_filter"}>{title}
    </div>
}
