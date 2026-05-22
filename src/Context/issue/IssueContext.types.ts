import {ReactNode} from "react";
import {HistoryType} from "../history/HistoryContext.types.ts";

export interface ChildrenPropsType {
  children: ReactNode;
}
export type IssueContextType = {
  allIssue: IssueType[];
  handleGetAllIssue: () => void;
  currentIssue: IssueType
  handleSetCurrentIssue: (issueId: number) => void
};

export type IssueType = {
  id: number;
  uuid: string;
  description: string;
  create_at: string;
  histories: [] | HistoryType[];
  user: null;
  is_delete: false;
};