import {UserDepartmentFilter} from "../atoms/UserDepartmentFilter.tsx";
import {UsersContext} from "../../../Context/users/UsersContext.tsx";
import {UsersContextType} from "../../../Context/users/UsersContext.types.ts";
import {useContext} from "react";

export const UsersDepartmentFilterBlock = () => {
    const {allDepartments, currentDepartmentFilter} = useContext(UsersContext) as UsersContextType
    return (
        <div className="users-department-filter-container">
            {allDepartments.map(filter => <UserDepartmentFilter
                key={filter.id}
                title={filter.title}
                filter={currentDepartmentFilter}/>)}
        </div>
    );
};

