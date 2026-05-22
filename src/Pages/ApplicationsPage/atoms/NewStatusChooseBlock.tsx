// import {techStatus} from "../../../consts/techStatus.ts";
// import {useContext} from "react";
// import {TechContext} from "../../../Context/tech/TechContext.tsx";
// import {TechContextType} from "../../../Context/tech/TechContext.types.ts";
//
// type Props = {
//     statusId: number
// }
// export const ChooseTechStatusBlock = ({statusId}: Props) => {
//     let color = "#fff";
//     if (statusId === 4) {
//         color = "#8D53FF";
//     } else if (statusId === 2) {
//         color = "#FFA500";
//     } else if (statusId === 3) {
//         color = "#FF1744";
//     } else if (statusId === 1) {
//         color = "#76FF03";
//     } else if (statusId === 0) {
//         color = "#AAA";
//     }
//     let status = ""
//     if (statusId === 4) {
//         status = "Передано в другой офис";
//     } else if (statusId === 2) {
//         status = "Закреплено";
//     } else if (statusId === 3) {
//         status = "Списано";
//     } else if (statusId === 1) {
//         status = "Резерв";
//     } else if (statusId === 0) {
//         status = "Укажите статус";
//     }
//
//     return <div className="tech_status_block">
//         {statusId ? <div style={{backgroundColor: color}}
//                          className="status_color"
//         /> : null}
//         {status}
//     </div>
// }
// export const NewStatusChooseBlock = () => {
//     const {handleSetNewTechStatusId} = useContext(TechContext) as TechContextType
//     return <div
//         className={"w-full flex flex-col h-full bg-neutral-50 p-4 rounded-[40px] gap-4 overflow-y-scroll"}>
//         {techStatus.map(status => <div
//             key={status.id}
//             onClick={() => handleSetNewTechStatusId(status.id)}
//             className="cursor-pointer items-center flex flex-row justify-between bg-neutral-100 p-2 rounded-[40px]">
//             <ChooseTechStatusBlock statusId={status.id}/>
//         </div>)}
//     </div>
// }