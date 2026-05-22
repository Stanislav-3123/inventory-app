import {UsersContextType} from "../../../Context/users/UsersContext.types.ts";
import {useContext} from "react";
import {UsersContext} from "../../../Context/users/UsersContext.tsx";
import {Title} from "../../../components/Titles/Title.tsx";
import {UserListCard} from "../atoms/UserListCard.tsx";

export const UsersList = () => {
    const {filteredUsers} = useContext(UsersContext) as UsersContextType

    if (filteredUsers.length === 0) {
        return <Title className={"m-2 border-2 p-2 rounded-[30px] text-black text-2xl font-bold font-['Roboto']"}
                      title={"По заданым фильтрам пользователей не обнаружено !"}/>
    }
    return (
        <div className="users_list">
            {filteredUsers.map(user => <UserListCard key={user.id} user={user}/>)}
        </div>
    );
};
