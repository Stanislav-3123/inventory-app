import {useContext} from "react";
import {TechContext} from "../../../Context/tech/TechContext.tsx";
import {TechContextType} from "../../../Context/tech/TechContext.types.ts";
import {Title} from "../../../components/Titles/Title.tsx";

type TechTypeFilterButtonPropsType = {
    title: string
    filter: string
}

export const TechTypeFilterButton = (
    {title, filter}: TechTypeFilterButtonPropsType
) => {
    const {handleSetTechTypeFilter} = useContext(TechContext) as TechContextType
    let color = "#fff"
    if (title === "Все") {
        color = "#000"
    } else if (title === "Монитор") {
        color = "#6075F0"
    } else if (title === "Ноутбук") {
        color = "#8D53FF"
    } else if (title === "Другое") {
        color = "#aaa"
    } else if (title === "Аксессуары") {
        color = "#F96692"
    } else if (title === "Принтеры") {
        color = "#00B8FF"
    }

    return <div
        onClick={() => handleSetTechTypeFilter(title)}
        className={filter === title ? "tech-type-filter-button-active" : "tech-type-filter-button"}>
        <div
            style={{backgroundColor: color}}
            className="tech-type-filter-button-icon"/>
        <Title className={""} title={title}/>
    </div>
}