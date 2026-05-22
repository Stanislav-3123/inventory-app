import {useContext} from "react";
import {IssueContextType} from "../../../Context/issue/IssueContext.types";
import {IssueContext} from "../../../Context/issue/IssueContext";

type PageTitleProps = {
    title: string
}
export const PageTitle = ({title}: PageTitleProps) => {
    const {allIssue} = useContext(IssueContext) as IssueContextType
    return (
        <div className="w-full justify-start items-center gap-2.5 inline-flex">
            <div className="title_page_text">{title}</div>
            <div
                className="issue_title_page_count">{allIssue.length ? allIssue.length : (allIssue.length.toString())}</div>
        </div>
    );
};
