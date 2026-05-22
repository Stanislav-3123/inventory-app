import HistoryPageTitle from "./moleculas/HistoryPageTitle.tsx"
import {HistoryFiltersBlock} from "./moleculas/HistoryFiltersBlock.tsx"
import {FilteredHistoryList} from "./moleculas/FilteredHistoryList.tsx"
import {useContext, useEffect} from "react"
import {HistoryContext} from "../../Context/history/HistoryContext"
import {HistoryContextType} from "../../Context/history/HistoryContext.types"

export const HistoriesPage = () => {
    const {handleSetAllHistories} = useContext(HistoryContext) as HistoryContextType
    useEffect(() => {
        handleSetAllHistories()
    }, [])
    return (
        <div className="tech_page">
            <HistoryPageTitle/>
            <HistoryFiltersBlock/>
            <FilteredHistoryList/>
        </div>
    )
}
