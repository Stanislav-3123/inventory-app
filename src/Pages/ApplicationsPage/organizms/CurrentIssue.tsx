import {ReturnButton} from "../../../components/Buttons/ReturnButton";
import {ModalFrame} from "../../../components/Modal/ModalFrame";
import {Issue} from "./Issue";
import {HelpBlock} from "../../UsersPage/atoms/HelpBlock.tsx";
import {IssueContextType} from "../../../Context/issue/IssueContext.types.ts";
import {IssueContext} from "../../../Context/issue/IssueContext.tsx";
import {useContext, useEffect} from "react";
import {TechContext} from "../../../Context/tech/TechContext";
import {TechContextType} from "../../../Context/tech/TechContext.types";
import {UsersContext} from "../../../Context/users/UsersContext";
import {UsersContextType} from "../../../Context/users/UsersContext.types";

export const CurrentIssue = () => {
    const {currentIssue} = useContext(IssueContext) as IssueContextType
    const {handleGetAllTech} = useContext(TechContext) as TechContextType
    const {handleSetAllUsers} = useContext(UsersContext) as UsersContextType
    useEffect(() => {
        handleGetAllTech()
        handleSetAllUsers()
    }, []);
    return (
        <ModalFrame>
            <Issue/>
            <HelpBlock
                title={"Инструкция"}
                description={`Техника закрепленная к заявке: ${currentIssue.uuid}`}
            />
            <ReturnButton to={"/issue"}/>
        </ModalFrame>
    );
};
