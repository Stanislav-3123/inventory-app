import {useContext} from "react";
import {UsersContext} from "../../../Context/users/UsersContext.tsx";
import {UsersContextType} from "../../../Context/users/UsersContext.types.ts";

type UserDepartmentFilterPropsType = {
    filter: string
    title: string
}

export const UserDepartmentFilter = ({filter, title} : UserDepartmentFilterPropsType) => {
    const {handleSetDepartmentFilter} = useContext(UsersContext) as UsersContextType
    return <div
        onClick={() => handleSetDepartmentFilter(title)}
        className={filter === title ?
            "users_status_filter_active"
            : "users_status_filter"}>
        {title}
    </div>
};
