import {UsersContextType, UserType} from "../../../Context/users/UsersContext.types.ts";
import {Title} from "../../../components/Titles/Title.tsx";
import {StatusBlock} from "./StatusBlock.tsx";
import {DepartmentBlock} from "./DepartmentBlock.tsx";
import {Link} from "react-router-dom";
import {useContext} from "react";
import {UsersContext} from "../../../Context/users/UsersContext.tsx";

type UserListCardPropsType = {
    user: UserType
}

export const UserListCard = ({user}: UserListCardPropsType) => {
    const {handleSelectUser} = useContext(UsersContext) as UsersContextType
    return (
        <Link to={`/user/${user.id}`} onClick={() => handleSelectUser(user.id)}>
            <div className={"user_list_card"} >
                <div className={"user_list_card_head"}>
                    <Title className={"user_list_card_login"} title={user.name}/>
                    <Title className={"user_list_card_login"} title={user.lastname}/>
                </div>
                <div className={"user_list_card_footer"}>
                    <StatusBlock status={user.is_active}/>
                    <DepartmentBlock department={user.departament}/>
                </div>
            </div>
        </Link>
    );
};
