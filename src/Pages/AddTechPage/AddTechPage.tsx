import './addTechPage.css'
import {ModalFrame} from "../../components/Modal/ModalFrame.tsx";
import {ReturnButton} from "../../components/Buttons/ReturnButton.tsx";
import {AddTech} from "./organizms/AddTech.tsx";
import {HelpBlock} from "../UsersPage/atoms/HelpBlock.tsx";

export const AddTechPage = () => {
    return <ModalFrame>
        <AddTech/>
        <HelpBlock description={"Создаем новый шаблон для техники."} title={"Инструкция"}/>
        <ReturnButton to={'/tech'}/>
    </ModalFrame>
}