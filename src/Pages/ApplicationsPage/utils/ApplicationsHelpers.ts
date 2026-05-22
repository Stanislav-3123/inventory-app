import {IssueType} from "../../../Context/issue/IssueContext.types.ts";

export const getApplicationById = (allApplications: IssueType[], id: number) => {
    return allApplications.find(app => app.id === id)
}