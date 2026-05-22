// import {Title} from "../../../components/Titles/Title.tsx";
// import {ChangeEvent, useContext, useState} from "react";
// import {UsersContext} from "../../../Context/users/UsersContext.tsx";
// import {UsersContextType, UserType} from "../../../Context/users/UsersContext.types.ts";
// import {TechStatusBlock} from "../../EquipmentsPage/atoms/TechStatusBlock.tsx";
// import {UserBlock} from "./UserBlock.tsx";
//
// export const IssueTechStatusInput = () => {
//     const {allUsers} = useContext(UsersContext) as UsersContextType
//     const [statusId, setStatusId] = useState<number>(0);
//     const handleNumberChange = (e: any) => {
//         setStatusId(Number(e.target.value));
//     };
//     const [searchTerm, setSearchTerm] = useState<string>("");
//     const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
//     const [filteredUsers, setFilteredUsers] = useState<UserType[]>([]);
//
//     const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
//         const searchTerm = event.target.value.toLowerCase();
//         setSearchTerm(searchTerm);
//         const filteredUsers = allUsers.filter(user =>
//             user.name.toLowerCase().startsWith(searchTerm)
//         );
//         setFilteredUsers(filteredUsers);
//     };
//
//     const handleUserClick = (userId: number | undefined) => { if (userId) setSelectedUserId(userId)};
//     return (
//         <div className={"w-full flex flex-row justify-between"}>
//             <div className={"flex flex-col items-start gap-1"}>
//                 <Title title={"Статус:"} className={"font-bold"}/>
//                 <input
//                     onChange={handleNumberChange}
//                     value={statusId}
//                     type="number"
//                     className={"border w-[45px] cursor-pointer p-1 h-[23px]  rounded-[10px]"}/>
//                 <TechStatusBlock statusId={statusId}/>
//             </div>
//             <div>
//                 <Title title={"Пользователь:"} className={"font-bold"}/>
//                 <input
//                     className="border p-1 h-[23px] rounded-[30px]"
//                     type="text"
//                     placeholder="ФИО пользователя"
//                     value={searchTerm}
//                     onChange={handleSearchChange}
//                 />
//                 {searchTerm === "" ? null :
//                     filteredUsers.map(user => <div className={"flex flex-col"} key={user.id}
//                                                    onClick={() => handleUserClick(user?.id)}>
//                         {user.name}
//                     </div>)
//                 }
//                 {selectedUserId && (
//                    <UserBlock user={selectedUserId}/>
//                 )}
//             </div>
//         </div>
//     );
// };
