import {UsersContext} from "../../../Context/users/UsersContext.tsx";
import {UsersContextType} from "../../../Context/users/UsersContext.types.ts";
import {useContext} from "react";
import {Title} from "../../../components/Titles/Title.tsx";
import {StatusBlock} from "../atoms/StatusBlock.tsx";
import {DepartmentBlock} from "../atoms/DepartmentBlock.tsx";
import {ReturnButton} from "../../../components/Buttons/ReturnButton.tsx";
import {TechStatusBlock} from "../../EquipmentsPage/atoms/TechStatusBlock.tsx";
import {DeleteBtn} from "../../../components/Buttons/DeleteBtn.tsx";
import {Link, useNavigate} from "react-router-dom";
import axios from "axios";
import {HistoryContext} from "../../../Context/history/HistoryContext.tsx";
import {HistoryContextType} from "../../../Context/history/HistoryContext.types.ts";
import {AddBtn} from "../../../components/Buttons/AddBtn.tsx";

// interface TechHistory {
//     id: number;
//     tech: string;
//     serial_num: string;
//     note: string | null;
//     status: string;
//     status_id: number;
//     owner_id: number;
// }
//
// interface User {
//     id?: number;
//     login?: string;
//     password?: string;
//     email?: string;
//     name?: string;
//     lastname?: string;
//     permission?: string;
//     departament_id?: number;
//     departament?: string;
//     histories_owner?: TechHistory[];
//     is_active?: boolean;
//     telegram_id?: string
// }
//
// interface ApiResponse {
//     result: {
//         user: User;
//     };
// }

export const UserPage = () => {
    const navigate = useNavigate();
    const {selectedUser} = useContext(UsersContext) as UsersContextType
    const {handleSetCurrentHistory} = useContext(HistoryContext) as HistoryContextType
    const handleDeleteUser = async (userId: number) => {
        try {
            const response = await axios.put(`/api/user/change_status/${userId}`,
                {"is_active": false})
            if (response.status === 200) {
                console.log(response.data)
                return response.data
            } else if (response.status !== 200) {
                console.log(response.request.error);
            }
        } catch (error) {
            console.log(error);
        } finally {
            navigate('/user')
        }
    }
    const handleReturnUser = async (userId: number) => {
        try {
            const response = await axios.put(`/api/user/change_status/${userId}`,
                {"is_active": true})
            if (response.status === 200) {
                console.log(response.data)
                return response.data
            } else if (response.status !== 200) {
                console.log(response.request.error);
            }
        } catch (error) {
            console.log(error);
        } finally {
            navigate('/user')
        }
    }
    // const [user, setUser] = useState<User>();
    // const [loading, setLoading] = useState<boolean>(true);
    // const [error, setError] = useState<string | null>(null);
    //
    // useEffect(() => {
    //     const fetchUserData = async () => {
    //         try {
    //             const response = await fetch(`/api/user/${selectedUser.id}`);
    //             if (!response.ok) {
    //                 console.log(response);
    //             }
    //             const data: ApiResponse = await response.json();
    //             setUser(data.result.user);
    //         } catch (err: any) {
    //             setError(err.message || 'An error occurred');
    //         } finally {
    //             setLoading(false);
    //         }
    //     }
    //     fetchUserData().then()
    // }, []);
    //
    // async function changeUserStatus(login: string | undefined,
    //                                 password: string | undefined,
    //                                 name: string | undefined,
    //                                 lastname: string | undefined,
    //                                 email: string | undefined,
    //                                 permission_id: string | undefined,
    //                                 telegram_id: string | undefined) {
    //     return fetch(`/api/user/${selectedUser?.id}`, {
    //         method: "PUT",
    //         headers: {
    //             accept: "application/json",
    //             'Content-Type': 'application/json',
    //         },
    //         body: JSON.stringify({
    //             login: login,
    //             password: password,
    //             name: name,
    //             lastname: lastname,
    //             email: email,
    //             permission_id: permission_id,
    //             is_active: false,
    //             telegram_id: telegram_id
    //         })
    //     })
    // }
    // const handleChangeUserStatus = async () => {
    //     try {
    //         const response = changeUserStatus(selectedUser?.login,
    //             selectedUser?.name,
    //             selectedUser?.password,
    //             selectedUser?.lastname,
    //             selectedUser?.email,
    //             selectedUser?.permission,
    //             selectedUser?.telegram_id
    //         )
    //         console.log(response)
    //         if ((await response).ok) {
    //             alert(`Пользователь ${user?.name} уволен`)
    //         }
    //     } catch (error) {
    //     }
    // }

    if (selectedUser) {
        return <div
            className="border-back_black_dark fixed w-full h-full inset-0 flex flex-row gap-px items-start justify-start z-30 bg-black bg-opacity-40">
            <div
                className="w-[640px] h-full p-8 bg-white rounded-r-[40px] flex-col items-start inline-flex justify-between">
                <div>
                    <Title className={"text-black text-4xl pb-6 font-bold font-['Roboto']"}
                           title={"Информация о пользователе:"}/>
                    <div className="flex flex-row justify-between w-full h-fit">
                        <Title
                            className={"w-96 text-neutral-800 text-[32px] font-bold font-['Roboto']"}
                            title={`${selectedUser.name} ${selectedUser.lastname}`}/>
                        <Title copy
                               title={selectedUser.email}
                               className={"text-gray-700 flex gap-1 items-center"}/>
                    </div>
                    <div
                        className="w-full h-7 justify-between items-center inline-flex">
                        <StatusBlock
                            status={selectedUser.is_active}/>
                        <DepartmentBlock
                            department={selectedUser.departament}/>
                    </div>
                    <div
                        className={"pt-[50px] w-[576px] h-fit  flex flex-col gap-2 justify-center"}>
                        <Title title={"Закрепленная техника:"}
                               className={"text-gray-800 text-lg font-bold font-['Roboto']"}/>
                        {selectedUser?.histories_owner.length === 0 ?
                            <Title title={"Нет техники"} className={"text-xl font-bold font-['Roboto']"}/> : null}
                        {selectedUser?.histories_owner.map((history, index) => <Link
                            to={`/history/${history.id}`}
                            onClick={() => handleSetCurrentHistory(history.id)}
                            key={history.id}
                            className="items-center border-2 rounded-[40px] p-2 flex flex-row gap-6 w-full">
                            <Title title={`${index + 1}.`} className={"text-lg font-bold font-['Roboto']"}/>
                            <div className={"flex flex-row justify-between w-full h-fit"}>
                                <Title title={history.tech} className={"text-lg font-bold font-['Roboto']"}/>
                                <Title title={history.serial_num} className={"text-sm font-bold font-['Roboto']"}/>
                            </div>
                            <TechStatusBlock statusId={history.status_id}/>
                        </Link>)}
                    </div>
                </div>
                {selectedUser.is_active ?
                    <DeleteBtn onClick={() => handleDeleteUser(selectedUser.id)} title={"Уволить"}/> :
                    <AddBtn onClick={() => handleReturnUser(selectedUser.id)} title={"Вернуть в штат"}/>
                }
            </div>
            <ReturnButton to={'/user'}/>
        </div>
    }
}

