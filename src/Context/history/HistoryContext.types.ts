import React from "react";

export interface ChildrenPropsType {
    children: React.ReactNode
}



export type HistoryContextType = {
    allHistory: AllHistoryType[]
    handleSetAllHistories: () => void
    filteredHistory: AllHistoryType[]
    handleSetFilteredHistories: () => void
    handleSetCurrentHistory: (historyId: number) => void
    selectedHistory: CurrentHistoryType | undefined
}
//  запросу issue/all
export type HistoryType = {
    "id": number
    "tech": string
    "serial_num": string
    "status": string
    "status_id": number
    "owner"?: string
    "owner_id": number

}
export type CurrentHistoryType = {
    "id": number,
    "update_at": string,
    "serial_num": string,
    "note": null,
    "status": {
        "title": string,
        "id": number,
        "is_delete": boolean
    },
    "tech": {
        "id": number,
        "title": string,
        "description": string,
        "type_id": number
    },
    "owner": {
        "id": number,
        "name": string,
        "lastname": string
    },
    "user_update": {
        "id": number,
        "name": string,
        "lastname": string
    },
    "is_delete": boolean
}

export type AllHistoryType = {
    "id": number,
    "update_at": string,
    "serial_num": string,
    "status": string,
    "note": null | string
    "tech": {
        "id": number,
        "title": string,
        "description": string,
        "type_id": number
    },
    "is_last": boolean,
    "parent": null | number
    "children": null
}

