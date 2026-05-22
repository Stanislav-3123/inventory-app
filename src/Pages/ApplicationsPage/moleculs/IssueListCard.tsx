import {IssueContextType, IssueType} from "../../../Context/issue/IssueContext.types.ts";
import {Title} from "../../../components/Titles/Title.tsx";
import {Link} from "react-router-dom";
import {DetailsHoverBlock} from "../../EquipmentsPage/atoms/DetailsHoverBlock.tsx";
import {useContext} from "react";
import {IssueContext} from "../../../Context/issue/IssueContext.tsx";

type IssueListCardPropsType = {
    issue: IssueType;
};

export const IssueListCard = ({issue}: IssueListCardPropsType) => {
    const {handleSetCurrentIssue} = useContext(IssueContext) as IssueContextType
    return (
        <Link onClick={() => handleSetCurrentIssue(issue.id)} className={"issue_list_card"}
              to={`/issue/${issue.create_at}`}>
            <div className={"issue_list_card_titles"}>
                <Title title={`№ ${issue.uuid}`} className={"text-zinc-600 text-sm font-medium font-['Roboto']"}/>
                <DetailsHoverBlock/>
            </div>
        </Link>
    );
};
