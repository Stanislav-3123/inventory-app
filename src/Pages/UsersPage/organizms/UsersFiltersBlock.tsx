import {UsersDepartmentFilterBlock} from "../moleculs/UsersDepartmentFilterBlock.tsx";
import {UsersStatusFilterBlock} from "../moleculs/UsersStatusFilterBlock.tsx";

export const UsersFiltersBlock = () => {
    return (
        <div className="users_filters_container">
            <UsersDepartmentFilterBlock/>
            <UsersStatusFilterBlock/>
        </div>
    );
};