import {ModalFrame} from "../../components/Modal/ModalFrame.tsx";
import {ReturnButton} from "../../components/Buttons/ReturnButton.tsx";
import {Title} from "../../components/Titles/Title.tsx";
import {permissions} from "../../consts/permission.ts";
import {DecorationCorner} from "../../components/accets/Icons/DecorationСorner.tsx";
import {useState} from "react";
import {NewUserLogin} from "./atoms/NewUserLogin.tsx";
import {NewUserPassword} from "./atoms/NewUserPassword.tsx";
import {NewUserEmail} from "./atoms/NewUserEmail.tsx";
import {NewUserName} from "./atoms/NewUserName.tsx";
import {NewUserLastname} from "./atoms/NewUserLastname.tsx";
import {NewUserUserPermissionId} from "./atoms/NewUserUserPermissionId.tsx";
import {NewUserDepartamentId} from "./atoms/NewUserDepartamentId.tsx";
import {SaveButton} from "../../components/Buttons/SaveButton.tsx";
import {ClearButton} from "../../components/Buttons/ClearButton.tsx";

export const Departments = () => {
    return <div
        className="w-full h-fit p-8 bg-stone-50 rounded-tl-[20px] rounded-tr-[20px] rounded-br-[20px] justify-center items-start flex flex-col">
        <Title className={"text-xl font-bold font-['Roboto'] text-back_black_dark"} title={"Отдел:"}/>
        <Title className={"font-bold"} title={"1 - Служба персонала"}/>
        <Title className={"font-bold"} title={"2 - Финансово-экономическая служба"}/>
        <Title className={"font-bold"} title={"3 - ИТ отдел"}/>
        <Title className={"font-bold"} title={"4 - Юридический отдел"}/>
        <Title className={"font-bold"} title={"5 - ВД 40"}/>
    </div>
}
export const DepartmentsHelpBlock = () => {
    return <div className="w-full flex flex-row items-start">
        <DecorationCorner/>
        <Departments/>
    </div>
}
export const PermissionsHelpBlock = () => {
    return <div className="w-full flex flex-row items-start">
        <DecorationCorner/>
        <Permissions/>
    </div>
}
export const Permissions = () => {
    return <div
        className="w-full h-fit p-8 bg-stone-50 rounded-tl-[20px] rounded-tr-[20px] rounded-br-[20px] justify-center items-start flex flex-col">
        <Title className={"text-xl font-bold font-['Roboto'] text-back_black_dark"} title={"Уровень доступа:"}/>
        {permissions.map(p => <div className={"font-bold"}>{p.id} - {p.title}</div>)}
    </div>
}
export const AddUserHelpBlock = () => {
    return <div className="bg-white flex flex-col items-start justify-start h-full w-[360px] p-8 gap-6 rounded-[40px]">
        <Title className={"text-xl font-bold font-['Roboto'] text-back_black_dark"}
               title={"Инструкция по добавлению пользователя:"}/>
        <PermissionsHelpBlock/>
        <DepartmentsHelpBlock/>
    </div>
}
export const AddUser = () => {
    const [newUserLogin, setNewUserLogin] = useState<string>("");
    const handleSetNewUserLogin = (login: string) => {
        setNewUserLogin(login)
    }
    const [newUserPassword, setNewUserPassword] = useState<string>("");
    const handleSetNewUserPassword = (password: string) => {
        setNewUserPassword(password)
    }
    const [newUserEmail, setNewUserEmail] = useState<string>("");
    const handleSetNewUserEmail = (email: string) => {
        setNewUserEmail(email)
    }
    const [newUserName, setNewUserName] = useState<string>("");
    const handleSetNewUserName = (name: string) => {
        setNewUserName(name)
    }
    const [newUserLastname, setNewUserLastname] = useState<string>("");
    const handleSetNewLastName = (lastname: string) => {
        setNewUserLastname(lastname)
    }
    const [newUserPermissionId, setNewUserPermissionId] = useState<number>(3);
    const handleSetUserPermissionId = (permission: number) => {
        setNewUserPermissionId(permission)
    }
    const [newUserDepartamentId, setNewUserDepartamentId] = useState<number>(0);
    const handleSetNewUserDepartamentId = (department: number) => {
        setNewUserDepartamentId(department)
    }
    const handleClearAddUserForm = () => {
        setNewUserLogin("")
        setNewUserPassword("")
        setNewUserEmail("")
        setNewUserName("")
        setNewUserLastname("")
        setNewUserPermissionId(3)
        setNewUserDepartamentId(0)
    }

    async function AddUser(newUserLogin: string,
                           newUserPassword: string,
                           newUserEmail: string,
                           newUserName: string,
                           newUserLastname: string,
                           newUserPermissionId: number,
                           newUserDepartamentId: number
    ) {
        return fetch(`/api/user/`, {
            method: "POST",
            headers: {
                accept: "application/json",
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                login: newUserLogin,
                password: newUserPassword,
                email: newUserEmail,
                name: newUserName,
                lastname: newUserLastname,
                permission_id: newUserPermissionId,
                departament_id: newUserDepartamentId
            })
        })
    }

    const handleAddNewUser = async () => {
        try {
            const response = AddUser(newUserLogin,
                newUserPassword,
                newUserEmail,
                newUserName,
                newUserLastname,
                newUserPermissionId,
                newUserDepartamentId)
            console.log(response)
            if ((await response).ok) {
                alert(`Пользователь ${newUserName}  ${newUserLastname} успешно добавлен`)
                handleClearAddUserForm()
            }
        } catch (error) {
            console.error("error:", error);
            alert("Что-ото пошло не так")
        }
    }

    return <div
        className={"w-[640px] h-full rounded-r-[40px] flex flex-col justify-around items-start p-8 bg-white"}>
        <Title
            className={"add_tech_container_title"}
            title={"Добавить пользователя"}/>
        <div className="AddTechForm">
            <NewUserLogin
                error={false}
                type={"text"}
                onChange={(e) => handleSetNewUserLogin(e.target.value)}
                placeholder={"Login"}
                value={newUserLogin}
                className={"add_tech_input"}
                autofocus
                label={"Логин"}
            />
            <NewUserPassword
                error={false}
                type={"text"}
                placeholder={"Password"}
                onChange={(e) => handleSetNewUserPassword(e.target.value)}
                value={newUserPassword}
                className={"add_tech_input"}
                label={"Пароль"}
            />
            <NewUserEmail
                error={false}
                type={"text"}
                placeholder={"Email"}
                onChange={(e) => handleSetNewUserEmail(e.target.value)}
                value={newUserEmail}
                className={"add_tech_input"}
                label={"Почта"}
            />
            <NewUserName
                error={false}
                type={"text"}
                placeholder={"Имя"}
                onChange={(e) => handleSetNewUserName(e.target.value)}
                value={newUserName}
                className={"add_tech_input"}
                label={"Имя"}
            />
            <NewUserLastname
                className={"add_tech_input"}
                type={"text"}
                error={false}
                value={newUserLastname}
                onChange={(e) => handleSetNewLastName(e.target.value)}
                label={"Фамилия"} placeholder={"Фамилия"}/>
            <NewUserUserPermissionId
                className={"add_tech_input"}
                type={"number"}
                error={false}
                value={newUserPermissionId}
                onChange={(e) => handleSetUserPermissionId(e.target.value)}
                label={"Уровень доступа"} placeholder={"Уровень доступа"}/>
            <NewUserDepartamentId
                className={"add_tech_input"}
                type={"number"}
                error={false}
                onChange={(e) => handleSetNewUserDepartamentId(e.target.value)}
                value={newUserDepartamentId}
                label={"Отдел"} placeholder={"Отдел"}/>
        </div>
        <div className="buttons_block">
            <SaveButton className={"save_blue_button"} title={"Добавить"} onClick={handleAddNewUser}/>
            <ClearButton className={"clear_button"} title={"Сбросить изменения"} onClick={handleClearAddUserForm}/>
        </div>
    </div>
}

export const AddUserPage = () => {
    return <ModalFrame>
        <AddUser/>
        <AddUserHelpBlock/>
        <ReturnButton to={'/user'}/>
    </ModalFrame>
}