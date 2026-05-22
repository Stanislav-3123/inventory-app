import {useContext} from "react";
import {UsersContext} from "../../../Context/users/UsersContext.tsx";
import {UsersContextType, UserType} from "../../../Context/users/UsersContext.types.ts";
import {DepartmentBlock} from "../../UsersPage/atoms/DepartmentBlock.tsx";

type Props = {
    user: number
}
export const UserBlock = ({user}: Props) => {
    const {allUsers} = useContext(UsersContext) as UsersContextType
    const selectedUser: UserType | undefined = allUsers.find((u: UserType) => u.id === user)
    if (selectedUser) {
        return (
            <div className={"flex flex-row gap-1"}>
              <div>{selectedUser.name}</div>
              <div>{selectedUser.lastname}</div>
              <DepartmentBlock department={selectedUser.departament}/>
            </div>
        );
    }
}