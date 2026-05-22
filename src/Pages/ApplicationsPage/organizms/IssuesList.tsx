import {useContext, useEffect} from "react";
import {IssueListCard} from "../moleculs/IssueListCard.tsx";
import {IssueContext} from "../../../Context/issue/IssueContext.tsx";
import {IssueContextType} from "../../../Context/issue/IssueContext.types.ts";


export const IssuesList = () => {
    const {handleGetAllIssue, allIssue} = useContext(IssueContext) as IssueContextType;
    useEffect(() => {
        handleGetAllIssue()
    }, []);
    return <div className="flex flex-row gap-4">
        {allIssue.map(issue => <IssueListCard key={issue.id} issue={issue}/>)}
    </div>
}