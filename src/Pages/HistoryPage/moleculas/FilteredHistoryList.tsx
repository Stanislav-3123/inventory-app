import {useContext, useEffect} from "react";
import {Title} from "../../../components/Titles/Title.tsx";
import {HistoryContext} from "../../../Context/history/HistoryContext.tsx";
import {HistoryContextType} from "../../../Context/history/HistoryContext.types.ts";
import {HistoryListCard} from "../atoms/HistoryListCard.tsx";

export const FilteredHistoryList = () => {
    const {allHistory, handleSetAllHistories} = useContext(HistoryContext) as HistoryContextType
    useEffect(() => {
        handleSetAllHistories()
    }, []);
    if (allHistory.length === 0) {
        return <Title title={"Техники данного типа нет в наличии !"}
                      className={"text-black text-2xl font-bold font-['Roboto']"}/>
    }
    return <div className="filtered_tech_container">
        {allHistory.map(history => (<HistoryListCard history={history} key={history.id}/>))}
    </div>
}


