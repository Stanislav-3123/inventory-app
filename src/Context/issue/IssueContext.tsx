import React, {createContext, useState} from "react";
import {
    ChildrenPropsType,
    IssueContextType,
    IssueType,
} from "./IssueContext.types";
import {getAllIssue} from "../../api/issue";

const IssueContext = createContext<IssueContextType | null>(null);

const IssueContextProvider: React.FC<{ children: React.ReactNode }> = ({
                                                                           children,
                                                                       }: ChildrenPropsType) => {
    const [allIssue, setAllIssue] = useState<IssueType[] | []>([])
    const [currentIssue, setCurrentIssue] = useState<IssueType>({
        "id": 1,
        "uuid": "ID-из-1C",
        "description": "Техника без Заявки",
        "create_at": "2024-06-11T11:33:51.902000",
        "histories": [
            {
                "id": 2,
                "tech": "Клавиатура механическая",
                "serial_num": "Новый серийный номер",
                "status": "Резерв",
                "status_id": 1,
                "owner": "АД - мин - Ад",
                "owner_id": 2
            },
            {
                "id": 3,
                "tech": "ASUS Vivobook",
                "serial_num": "K87 RGB",
                "status": "Закреплено",
                "status_id": 2,
                "owner": "АД - мин - Ад",
                "owner_id": 3
            }
        ],
        "user": null,
        "is_delete": false
    })
    const handleSetCurrentIssue = (issueId: number) => {
        //фиксирует выбранную заявку и редиректит на вложеный роут
        const selectedIssue = allIssue.find(issue => issue.id === issueId)
        if (selectedIssue) setCurrentIssue(selectedIssue);
    };
    const handleGetAllIssue = () => {
        try {
            getAllIssue().then((value: IssueType[]) => setAllIssue(value))
        } catch (error) {
            alert("failed to fetch all issue")
        }
    }
    return (
        <IssueContext.Provider
            value={{
                allIssue,
                handleGetAllIssue,
                currentIssue,
                handleSetCurrentIssue,
            }}
        >
            {children}
        </IssueContext.Provider>
    );
};

export {IssueContext, IssueContextProvider}
