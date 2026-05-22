import {Title} from "../../../components/Titles/Title.tsx";
import {AllHistoryType, HistoryContextType} from "../../../Context/history/HistoryContext.types.ts";
import {HistoryTypeBlock} from "./HistoryTypeBlock.tsx";
import {Link} from "react-router-dom";
import {useContext} from "react";
import {HistoryContext} from "../../../Context/history/HistoryContext";

type Props = {
    history: AllHistoryType
}

export const HistoryListCard = ({history}: Props) => {
    const {handleSetCurrentHistory} = useContext(HistoryContext) as HistoryContextType
    const dateString = `${history.update_at}`
    const date = new Date(dateString)
    const formattedDate = date.toISOString().slice(0, 10)
    const formattedTime = date.toTimeString().slice(0, 5)
    return   <Link
        onClick={() => handleSetCurrentHistory(history.id)}
        to={`/history/${history.id}`}>
        <div
            className="m-0.5 hover:shadow z-10 w-[270px] h-[200px] p-4 bg-white rounded-[40px]  flex-col justify-between items-center inline-flex">
            <Title title={history.tech.title}
                   className={"w-full text-text_black_dark text-lg text-center font-bold font-['Roboto']"}/>
            <HistoryTypeBlock typeId={history.tech.type_id}/>
            <Title title={"Серийный номер:"} className={"tech_list_title"}/>
            <Title title={history.serial_num} className="tech_list_title"/>
            <Title title={"Последнее изменение: "} className="tech_list_title"/>
            <Title title={`${formattedDate} в ${formattedTime}`} className="tech_list_title"/>
        </div>
    </Link>
}
