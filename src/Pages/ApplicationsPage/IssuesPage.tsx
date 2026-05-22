import {PageTitle} from "./moleculs/PageTitle.tsx";
import "./issue.css";
import {IssuesList} from "./organizms/IssuesList.tsx";

export const IssuesPage = () => {

    return (
        <div className="issues_page">
            <PageTitle title={"Заявки 1С"}/>
            <IssuesList/>
        </div>
    );
};
