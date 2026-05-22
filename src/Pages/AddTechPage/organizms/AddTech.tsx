import {Title} from "../../../components/Titles/Title.tsx";
import {ButtonsBlock} from "../moleculs/ButtonsBlock.tsx";
import {AddTechForm} from "../moleculs/AddTechForm.tsx";

export const AddTech = () => {
    return (
        <div className={"add_tech_container"}>
            <Title
                className={"add_tech_container_title"}
                title={"Добавить шаблон техники"}/>
            <AddTechForm/>
            <ButtonsBlock/>
        </div>
    );
};
