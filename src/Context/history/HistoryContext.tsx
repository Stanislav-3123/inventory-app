import {createContext, useState} from "react";
import {
    AllHistoryType,
    ChildrenPropsType,
    CurrentHistoryType,
    HistoryContextType,
} from "./HistoryContext.types.ts";
import {getAllHistory} from "../../api/history";

const HistoryContext = createContext<HistoryContextType | null>(null);

const HistoryContextProvider: React.FC<{ children: React.ReactNode }> = ({children}: ChildrenPropsType) => {
    const [allHistory, setAllHistory] = useState<AllHistoryType[] | []>([])
    const [filteredHistory, setFilteredHistory] = useState<AllHistoryType[]>(allHistory)
    const [selectedHistory, setSelectedHistory] = useState<CurrentHistoryType>()
    const handleSetAllHistories = () => {
        getAllHistory().then((value: AllHistoryType[]) => setAllHistory(value));
    }
    const handleSetFilteredHistories = () => {
        setFilteredHistory(allHistory)
    }
    const handleSetCurrentHistory = (historyId: number) => {
       const currentHistory = async () => {
           try {
               const response = await fetch(`/api/history/${historyId}`)
               if (!response.ok) {
                   console.log(response);
               }
               const data = await response.json();
               setSelectedHistory(data.result)
           } catch (error) {
               console.log(error)
           }

       }
        currentHistory().then()
    }
    return <HistoryContext.Provider
        value={{
            allHistory,
            filteredHistory,
            handleSetAllHistories,
            handleSetFilteredHistories,
            handleSetCurrentHistory,
            selectedHistory
        }}>
        {children}
    </HistoryContext.Provider>;
}
//
export {HistoryContext, HistoryContextProvider}
