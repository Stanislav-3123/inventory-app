import {HistoryType} from "../../Context/history/HistoryContext.types.ts";

export type AttachedIssueTechPropsType = {
	tech: [] | string[]
}
export type AttachedTechPropsType = {
	tech: string
}
export type IssueTechPropsType ={
	history: HistoryType
	index: number
}