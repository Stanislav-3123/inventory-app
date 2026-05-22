import {Title} from "../../components/Titles/Title.tsx";
import {UsersDepartmentFilterBlock} from "../UsersPage/moleculs/UsersDepartmentFilterBlock.tsx";
import {useContext, useEffect, useState} from "react";
import {UsersContext} from "../../Context/users/UsersContext.tsx";
import {UsersContextType, UserType} from "../../Context/users/UsersContext.types.ts";
import {StatusBlock} from "../UsersPage/atoms/StatusBlock.tsx";
import {DepartmentBlock} from "../UsersPage/atoms/DepartmentBlock.tsx";
import {Button} from "../../components/Buttons/Button.tsx";

type OffBoardingListCard = {
    user: UserType
    onClick: () => void
}
export const OffBoardingListCard = ({user, onClick}: OffBoardingListCard) => {
    return <div className={"user_list_card"} onClick={onClick}>
        <div className={"user_list_card_head"}>
            <Title className={"user_list_card_login"} title={user.name}/>
            <Title className={"user_list_card_login"} title={user.lastname}/>
        </div>
        <div className={"user_list_card_footer"}>
            <StatusBlock status={user.is_active}/>
            <DepartmentBlock department={user.departament}/>
        </div>
    </div>
}
const OffBoardingPageTitle = () => {
    return <div className="flex flex-row justify-between items-center w-full">
        <div className="flex items-center gap-[10px]">
            <Title
                title={"Оффбординг"}
                className={"users_title_page_text"}/>
        </div>
    </div>
}
const OffBoardingFiltersBlock = () => {
    return <div className="users_filters_container">
        <UsersDepartmentFilterBlock/>
    </div>
}
type OffListType = {
    "id": number,
    "tech": string,
    "serial_num": string,
    "status": string,
    "status_id": number,
    "owner_id": number
}
export const OffBoardingPage = () => {
    const {filteredUsers, handleSetAllUsers} = useContext(UsersContext) as UsersContextType;
    const [offboarding, setOffboarding] = useState<OffListType[]>([]);

    useEffect(() => {
        handleSetAllUsers()
    }, []);
    const handleUserClick = (user: UserType) => {
        setOffboarding(prevOffboarding => [...prevOffboarding, ...user.histories_owner]);
    };
    const DoubleHandleUserClick = () => {
        setOffboarding([])
    };
    return <div className="h-full bg-back_blue w-full flex flex-row justify-start items-start">
        <div className="users_page">
            <OffBoardingPageTitle/>
            <OffBoardingFiltersBlock/>
            <div className="users_list">
                {filteredUsers.length === 0 ?
                    <Title
                        className={"m-2 border-2 bg-white p-2 rounded-[30px] text-black text-2xl font-bold font-['Roboto']"}
                        title={"По заданым фильтрам пользователей не обнаружено !"}/>
                    :
                    filteredUsers.map(user => <OffBoardingListCard
                        key={user.id}
                        user={user}
                        onClick={() => handleUserClick(user)}
                    />)}
            </div>
        </div>
        <div className={"border-[1px] rounded-[30px] p-4 h-full bg-white w-fit flex flex-col justify-between"}>
            <div className={"flex flex-col gap-[20px] p-1 m-1"}>
                <Title
                    title={"Техника выбранных пользователей:"}
                    className={"text-black text-2xl font-bold font-['Roboto']"}/>
                <div className={"flex flex-col justify-between"}>
                    {offboarding.map((l, index) => <div className={"flex flex-row gap-2"}>
                        <Title title={`${index + 1}.`} className={"text-lg font-bold font-['Roboto']"}/>
                        <div className={"flex justify-between w-full"}>
                            <Title title={l.tech} className={"text-lg font-bold font-['Roboto']"}/>
                            <Title title={l.serial_num} className={"text-lg font-bold font-['Roboto']"}/>
                        </div>
                    </div>)}
                </div>
            </div>
            <Button title={"Очистить"} className={"login_button"} onClick={DoubleHandleUserClick}/>
        </div>
    </div>
}

