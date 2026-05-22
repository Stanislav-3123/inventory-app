import {IssueTechPropsType} from "../issue.types"
import {TechStatusBlock} from "../../EquipmentsPage/atoms/TechStatusBlock.tsx";
import {Title} from "../../../components/Titles/Title.tsx";
import {Link} from "react-router-dom";
import {useContext} from "react";
import {HistoryContext} from "../../../Context/history/HistoryContext.tsx";
import {HistoryContextType} from "../../../Context/history/HistoryContext.types.ts";

export const IssueTech = ({history, index}: IssueTechPropsType) => {
    const {handleSetCurrentHistory} = useContext(HistoryContext) as HistoryContextType

    return <Link
        onClick={() => handleSetCurrentHistory(history.id)}
        to={`/history/${history.id}`}
        className="w-full h-fit p-2 bg-white rounded-[20px] border border-zinc-300 justify-between items-center flex">
        <Title title={`${index + 1}.`} className={"text-neutral-800 text-sm font-bold font-['Roboto']"}/>
        <Title title={history.tech} className={"text-neutral-800 text-sm font-bold font-['Roboto']"}/>
        <Title title={history.serial_num} className={"text-neutral-800 text-sm font-bold font-['Roboto']"}/>
        <TechStatusBlock statusId={history.status_id}/>
    </Link>
}
