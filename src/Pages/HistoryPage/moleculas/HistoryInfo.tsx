import {useContext} from "react";
import {HistoryContext} from "../../../Context/history/HistoryContext.tsx";
import {HistoryContextType} from "../../../Context/history/HistoryContext.types.ts";
import {UsersContext} from "../../../Context/users/UsersContext.tsx";
import {UsersContextType} from "../../../Context/users/UsersContext.types.ts";
import {Title} from "../../../components/Titles/Title.tsx";
import {TechStatusBlock} from "../../EquipmentsPage/atoms/TechStatusBlock.tsx";
import {Link} from "react-router-dom";

export const HistoryInfo = () => {
    const {selectedHistory} = useContext(HistoryContext) as HistoryContextType
    const {handleSelectUser} = useContext(UsersContext) as UsersContextType
    return <div className="flex flex-col w-full h-fit gap-4 items-center">
        <Title
            className={"w-full text-neutral-800 text-[32px] font-bold font-['Roboto'] text-center"}
            title={selectedHistory?.tech.title}/>
        {selectedHistory?.tech.description && <Title
            title={`Описание: ${selectedHistory?.tech.description}`}
            className={"w-full text-gray-700 items-center text-center"}/>}
        <Title
            title={`Серийный номер: ${selectedHistory?.serial_num}`}
            className={"w-full text-gray-700 items-center text-center"}/>
        <div className="flex flex-row w-full gap-4 items-center justify-center">
            <Title className={""} title={"Статус:"}/>
            <TechStatusBlock statusId={selectedHistory?.status.id}/>
        </div>
        {selectedHistory?.owner && <Link
            onClick={() => handleSelectUser(selectedHistory?.owner.id)}
            to={`/user/${selectedHistory?.owner.id}`}>
            {selectedHistory?.owner && <Title
                className={"bg-gray p-2 rounded-2xl w-full text-black items-center text-center"}
                title={`Владелец: ${selectedHistory?.owner.name} ${selectedHistory?.owner.lastname}`}/>
            }
        </Link>}
        <Title className={""} title={"Последнее изменение:"}/>
        <div className="flex flex-col w-full gap-4 items-center justify-center">
            <Title className={""}
                   title={`Автор: ${selectedHistory?.user_update.name} ${selectedHistory?.user_update.lastname}`}/>
            <div className="flex flex-row items-center gap-1">
                <Title title={`Дата: ${selectedHistory?.update_at}`}
                       className={"text-gray-800 text-base font-medium font-['Roboto Condensed']"}/>
            </div>
        </div>
    </div>
}