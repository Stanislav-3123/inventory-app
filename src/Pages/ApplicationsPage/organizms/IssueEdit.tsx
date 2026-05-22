import {ChangeEvent, useContext, useState} from "react";
import {ReturnButton} from "../../../components/Buttons/ReturnButton";
import {ModalFrame} from "../../../components/Modal/ModalFrame";
import {IssueContext} from "../../../Context/issue/IssueContext";
import {IssueContextType} from "../../../Context/issue/IssueContext.types";
import {Title} from "../../../components/Titles/Title.tsx";
import {NewTechType, TechContextType} from "../../../Context/tech/TechContext.types.ts";
import {Button} from "../../../components/Buttons/Button.tsx";
import {TechContext} from "../../../Context/tech/TechContext.tsx";
import {IssueEditHelpBlock} from "../atoms/IssueEditHelpBlock.tsx";
import {TechListTypeChoose} from "../../EquipmentsPage/atoms/TechListTypeChoose.tsx";
import {UsersContext} from "../../../Context/users/UsersContext";
import {UsersContextType, UserType} from "../../../Context/users/UsersContext.types";
import {TechTitle} from "../atoms/TechTitle";
import {TechStatusBlock} from "../../EquipmentsPage/atoms/TechStatusBlock";
import {UserBlock} from "../atoms/UserBlock";

export const IssueEdit = () => {
    // context
    const {currentIssue} = useContext(IssueContext) as IssueContextType
    const {allUsers} = useContext(UsersContext) as UsersContextType
    const {allTech, isOpenTechChooseBlock, handleSetIsOpenTechChooseBlock} = useContext(TechContext) as TechContextType
    // local state
    const [newTechList, setNewTechList] = useState<NewTechType[]>([])
    const [newTechSerialNum, setTNewTechSerialNum] = useState<string>("")
    const [statusId, setStatusId] = useState<number>(0);
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
    const [filteredUsers, setFilteredUsers] = useState<UserType[]>([]);
    // functions
    const handleClearTech = () => setNewTechList([])
    const handleSetStatusId = (e: any) => setStatusId(Number(e.target.value))
    const handleAddDraftTechToIssue = (techId: number) => {
        const copy = newTechList
        copy.push({id: techId, status_id: statusId, owner_id: selectedUserId, serial_num: newTechSerialNum})
        setNewTechList(copy)
    }
    const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
        const searchTerm = event.target.value.toLowerCase();
        setSearchTerm(searchTerm);
        const filteredUsers = allUsers.filter(user =>
            user.name.toLowerCase().startsWith(searchTerm)
        );
        setFilteredUsers(filteredUsers);
    };
    const handleUserClick = (userId: number | undefined) => userId && setSelectedUserId(userId)
    // api
    const addTechToIssue = async (techList: NewTechType[]) => {
        return fetch(`/api/issue/${currentIssue.id}`, {
            method: "PUT",
            headers: {
                accept: "application/json",
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                techs: techList
            })
        })
    }
    const handleAddTechToIssue = async () => {
        try {
            const response = addTechToIssue(newTechList)
            console.log(response)
            if ((await response).ok) {
                alert("успех")
            }
        } catch (error) {
            console.error("error:", error);
        }
    }
    return (
        <ModalFrame>
            <div
                className="w-[640px] h-full p-4 bg-white rounded-r-[40px] flex-col justify-between items-start inline-flex">
                {isOpenTechChooseBlock ?
                    <div className="w-full h-full flex flex-col justify-between">
                        <div
                            className="w-full flex flex-col h-fit bg-neutral-200 p-4 rounded-[40px] gap-4 overflow-y-scroll">
                            {allTech.map(tech => <div
                                key={tech.id}
                                onClick={() => handleAddDraftTechToIssue(tech.id)}
                                className={tech.is_delete ? "hidden" : "cursor-pointer items-center flex flex-row justify-between bg-white p-2 px-8 gap-2 text-center rounded-[40px]"}>
                                <input className="cursor-pointer" type="checkbox"/>
                                <Title title={tech.title} className=""/>
                                <TechListTypeChoose typeId={tech.type}/>
                            </div>)}
                        </div>
                        <Button onClick={handleSetIsOpenTechChooseBlock} className="login_button h-[51px]"
                                title={"Перейти к заполнению"}/>
                    </div> :
                    <div className="h-full w-full flex flex-col justify-between">
                        <div
                            className={"w-[576px] h-full py-4 rounded-[20px] flex-col justify-start items-start gap-4 inline-flex"}>
                            <Title title={`Описание: ${currentIssue.description}`}
                                   className={"w-full justify-center text-gray-800 text-lg font-bold font-['Roboto'] h-[53px] px-8 py-4 bg-sky-100 rounded-[20px] border border-white flex-col items-start gap-4 inline-flex"}/>
                            <div className="flex flex-col gap-4 w-full h-full overflow-y-scroll">
                                {newTechList.map(tech => <div
                                    className={"h-fit w-full p-2 rounded-[10px] border border-neutral-200 items-start flex flex-col gap-1"}
                                    key={tech.id}>
                                    <TechTitle className={"flex w-full flex-row items-start justify-between h-full"}
                                               techId={tech.id}/>
                                    <div className={"flex w-full flex-col items-start gap-4"}>
                                        <input placeholder={"Серийный номер"}
                                               autoFocus
                                               onChange={(e) => setTNewTechSerialNum(e.target.value)}
                                               value={newTechSerialNum}
                                               className={"w-full h-8 px-6 py-4 bg-sky-100 rounded-[10px] border border-neutral-800 justify-start items-center gap-2.5 inline-flex"}/>
                                        <div className={"flex w-full flex-row items-start justify-between h-full"}>
                                            <div className={"w-full flex flex-row justify-between"}>
                                                <div className={"flex flex-col items-start gap-1"}>
                                                    <Title title={"Статус:"} className={"font-bold"}/>
                                                    <input
                                                        onChange={handleSetStatusId}
                                                        value={statusId}
                                                        type="number"
                                                        className={"border w-[45px] cursor-pointer p-1 h-[23px]  rounded-[10px]"}/>
                                                    <TechStatusBlock statusId={tech.status_id}/>
                                                </div>
                                                <div>
                                                    <Title title={"Пользователь:"} className={"font-bold"}/>
                                                    <input
                                                        className="border p-1 h-[23px] rounded-[30px]"
                                                        type="text"
                                                        placeholder="ФИО пользователя"
                                                        value={searchTerm}
                                                        onChange={handleSearchChange}
                                                    />
                                                    {searchTerm === "" ? null :
                                                        filteredUsers.map(user => <div className={"flex flex-col"}
                                                                                       key={user.id}
                                                                                       onClick={() => handleUserClick(user?.id)}>
                                                            {user.name}
                                                        </div>)
                                                    }
                                                    {selectedUserId && (
                                                        <UserBlock user={selectedUserId}/>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>)}
                            </div>
                            <button
                                onClick={handleSetIsOpenTechChooseBlock}
                                className={"w-[576px] h-fit p-1 rounded-[10px] border border-zinc-300 justify-between items-center gap-[78px] inline-flex cursor-pointer"}>
                                <Title
                                    title={"Добавить технику"}
                                    className={" text-zinc-600 text-sm font-bold font-['Roboto']"}/>
                                <div
                                    className={"w-12 h-12 bg-sky-100 rounded-[10px] justify-center items-center gap-2.5 inline-flex"}>
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                                         xmlns="http://www.w3.org/2000/svg">
                                        <g id="Group">
                                            <path id="Vector"
                                                  d="M15.0406 7.04047L8.81828 7.05928V0.959366C8.81855 0.833305 8.79392 0.708431 8.74581 0.591914C8.69769 0.475396 8.62703 0.369529 8.5379 0.28039C8.44876 0.191251 8.34289 0.120595 8.22637 0.0724785C8.10985 0.0243617 7.98498 -0.000268315 7.85892 2.20441e-06C7.73286 -0.000268315 7.60798 0.0243617 7.49147 0.0724785C7.37495 0.120595 7.26908 0.191251 7.17994 0.28039C7.0908 0.369529 7.02015 0.475396 6.97203 0.591914C6.92391 0.708431 6.89928 0.833305 6.89956 0.959366L6.91837 7.04064H0.959366C0.833305 7.04037 0.708431 7.065 0.591914 7.11311C0.475396 7.16123 0.369529 7.23189 0.28039 7.32103C0.191251 7.41017 0.120595 7.51603 0.0724785 7.63255C0.0243617 7.74907 -0.000268313 7.87394 2.20563e-06 8C-0.000268395 8.12605 0.0243628 8.25092 0.0724816 8.36743C0.1206 8.48394 0.191259 8.58979 0.2804 8.67892C0.369542 8.76804 0.47541 8.83868 0.591926 8.88678C0.708443 8.93488 0.833313 8.95949 0.959366 8.9592H6.90896V15.0406C6.90871 15.1667 6.93336 15.2916 6.98148 15.4081C7.02961 15.5246 7.10026 15.6304 7.1894 15.7196C7.27853 15.8087 7.38439 15.8794 7.5009 15.9275C7.61741 15.9756 7.74227 16.0002 7.86832 16C7.99438 16.0002 8.11924 15.9756 8.23575 15.9275C8.35226 15.8794 8.45812 15.8087 8.54725 15.7196C8.63638 15.6304 8.70704 15.5246 8.75517 15.4081C8.80329 15.2916 8.82794 15.1667 8.82769 15.0406V8.95937H15.0406C15.1667 8.95961 15.2916 8.93497 15.4081 8.88684C15.5246 8.83872 15.6304 8.76806 15.7196 8.67893C15.8087 8.58979 15.8794 8.48394 15.9275 8.36743C15.9756 8.25092 16.0002 8.12606 16 8C15.9998 7.74562 15.8986 7.50171 15.7188 7.32182C15.5389 7.14193 15.295 7.04074 15.0406 7.04047Z"
                                                  fill="#2962FF"/>
                                        </g>
                                    </svg>
                                </div>
                            </button>
                        </div>
                        <div className={"flex flex-row w-full gap-4"}>
                            <button
                                onClick={handleAddTechToIssue}
                                className={"w-full flex self-end h-[51px] px-8 bg-accent rounded-[100px] justify-center items-center gap-2.5 text-white text-base font-bold font-['Roboto']"}
                            >Сохранить
                            </button>
                            <Button
                                onClick={handleClearTech}
                                className={"w-full flex self-end h-[51px] px-8 bg-neutral-300 rounded-[100px] justify-center items-center gap-2.5 text-black text-base font-bold font-['Roboto']"}
                                title={"Сбросить"}/>
                        </div>
                    </div>}
            </div>
            <IssueEditHelpBlock/>
            <ReturnButton to={`/issue/${currentIssue.uuid}`}/>
        </ModalFrame>
    );
};
