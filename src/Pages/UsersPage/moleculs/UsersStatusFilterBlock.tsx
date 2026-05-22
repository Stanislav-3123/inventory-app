import {UserStatusFilter} from "../atoms/UserStatusFilter.tsx";
import {useContext} from "react";
import {UsersContext} from "../../../Context/users/UsersContext.tsx";
import {UsersContextType} from "../../../Context/users/UsersContext.types.ts";

export const UsersStatusFilterBlock = () => {
    const {currentStatusFilter} = useContext(UsersContext) as UsersContextType
    const allUserStatus = [{id: 0, title: "Все"},
        {id: 2, title: "Не работает"},
        {id: 1, title: "Работает"}]
    return (
        <div className="users-status-filter-container">
            {allUserStatus.map(filter => <UserStatusFilter
                title={filter.title}
                key={filter.id}
                filter={currentStatusFilter}/>)}
        </div>
    );
};

