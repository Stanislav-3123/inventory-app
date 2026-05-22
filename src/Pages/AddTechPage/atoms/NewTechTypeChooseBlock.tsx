// компонента фильтрует все виды категорий техники и мапит полученный массив в кнопки
import {useContext} from "react";
import {TechContext} from "../../../Context/tech/TechContext.tsx";
import {TechContextType} from "../../../Context/tech/TechContext.types.ts";
import {TechTypeBlock} from "../../EquipmentsPage/atoms/TechTypeBlock.tsx";
import {Title} from "../../../components/Titles/Title.tsx";

export const NewTechTypeChooseBlock = () => {
    const {allTechTypes, handleSetNewTechType} = useContext(TechContext) as TechContextType
    return <div className={"choice_tech_type_container"}>
        <Title className={"text-black text-2xl font-bold font-['Roboto']"} title={"Типы:"}/>
        {allTechTypes.map(type => <TechTypeBlock
            typeId={type.id}
            key={type.id}
            onClick={() => handleSetNewTechType(type.id)}/>)}
    </div>
};

