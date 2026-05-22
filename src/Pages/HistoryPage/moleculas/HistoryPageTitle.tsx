import {Title} from "../../../components/Titles/Title.tsx";
import {useContext} from "react";
import {HistoryContext} from "../../../Context/history/HistoryContext.tsx";
import {HistoryContextType} from "../../../Context/history/HistoryContext.types.ts";


const HistoryPageTitle = () => {
    const {allHistory} = useContext(HistoryContext) as HistoryContextType
    return (
        <div className="flex flex-row gap-[10px] items-center">
            <Title title={"Закрепленная техника"} className={"tech_title_page_text"}/>
            <div
                className="tech_title_page_count">
                {allHistory.length}
            </div>
        </div>
    );
};

export default HistoryPageTitle;