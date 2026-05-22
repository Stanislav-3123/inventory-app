// import {TechTitle} from "../../ApplicationsPage/atoms/TechTitle";
// import {Title} from "../../../components/Titles/Title";
// import {TechStatusBlock} from "../../EquipmentsPage/atoms/TechStatusBlock";
// import {UserBlock} from "../../ApplicationsPage/atoms/UserBlock";
// import {UserType} from "../../../Context/users/UsersContext.types";
// import {NewTechType} from "../../../Context/tech/TechContext.types";
// type PropsType = {
//     tech: NewTechType
//     setTNewTechSerialNum: () => void
//     handleNumberChange: () => void
//     searchTerm: string
//     handleSearchChange: () => void
//     filteredUsers: UserType[]
//     handleUserClick: (id: number | undefined) => void
//     selectedUserId: number
// }
//  export const NewHistories = ({tech, setTNewTechSerialNum, handleNumberChange, searchTerm, handleSearchChange, filteredUsers, handleUserClick, selectedUserId}: PropsType) => {
//     return (
//         <div
//             className={"h-fit w-full p-2 rounded-[10px] border border-neutral-200 items-start flex flex-col gap-1"}
//             key={tech.id}>
//             <TechTitle className={"flex w-full flex-row items-start justify-between h-full"}
//                        techId={tech.id}/>
//             <div className={"flex w-full flex-col items-start gap-4"}>
//                 <input placeholder={"Серийный номер"}
//                        autoFocus
//                        onChange={(e) => setTNewTechSerialNum(e.target.value)}
//                        value={tech.serial_num}
//                        className={"w-full h-8 px-6 py-4 bg-sky-100 rounded-[10px] border border-neutral-800 justify-start items-center gap-2.5 inline-flex"}/>
//                 <div className={"flex w-full flex-row items-start justify-between h-full"}>
//                     <div className={"w-full flex flex-row justify-between"}>
//                         <div className={"flex flex-col items-start gap-1"}>
//                             <Title title={"Статус:"} className={"font-bold"}/>
//                             <input
//                                 onChange={handleNumberChange}
//                                 value={tech.status_id}
//                                 type="number"
//                                 className={"border w-[45px] cursor-pointer p-1 h-[23px]  rounded-[10px]"}/>
//                             <TechStatusBlock statusId={tech.status_id}/>
//                         </div>
//                         <div>
//                             <Title title={"Пользователь:"} className={"font-bold"}/>
//                             <input
//                                 className="border p-1 h-[23px] rounded-[30px]"
//                                 type="text"
//                                 placeholder="ФИО пользователя"
//                                 value={searchTerm}
//                                 onChange={handleSearchChange}
//                             />
//                             {searchTerm === "" ? null :
//                                 filteredUsers.map(user => <div className={"flex flex-col"}
//                                                                key={user.id}
//                                                                onClick={() => handleUserClick(user?.id)}>
//                                     {user.name}
//                                 </div>)
//                             }
//                             {selectedUserId && (
//                                 <UserBlock user={selectedUserId}/>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }
