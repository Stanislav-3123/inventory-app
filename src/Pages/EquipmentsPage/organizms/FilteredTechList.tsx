// список всего отфильтрованного оборцдования оборудования
import {useContext, useEffect} from "react";
import {TechContextType} from "../../../Context/tech/TechContext.types.ts";
import {TechContext} from "../../../Context/tech/TechContext.tsx";
import {TechListCard} from "../moleculas/TechListCard.tsx";
import {Title} from "../../../components/Titles/Title.tsx";

export const FilteredTechList = () => {
    const {filteredTech, handleGetAllTech} = useContext(TechContext) as TechContextType
    useEffect(() => {
        handleGetAllTech()
    }, [filteredTech]);
    if (filteredTech.length === 0) {
        return <Title title={"Шаблона данного типа нет в наличии !"}
                      className={"text-black text-2xl font-bold font-['Roboto']"}/>
    }
    return (
        <div className="filtered_tech_container">
            {filteredTech.map(tech => (<TechListCard tech={tech} key={tech.id}/>
            ))}
        </div>
    );
};


