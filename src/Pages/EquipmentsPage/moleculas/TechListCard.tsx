import {TechContextType, TechType} from "../../../Context/tech/TechContext.types.ts";
import {Title} from "../../../components/Titles/Title.tsx";
import {Link} from "react-router-dom";
import {useContext} from "react";
import {TechContext} from "../../../Context/tech/TechContext";

type TechListCardPropsType = {
    tech: TechType;
};
type TechListTypePropsType = {
    type: string;
}
export const TechListType = ({type}: TechListTypePropsType) => {
    let color = "#fff"
    if (type === "Другое") {
        color = "#000"
    } else if (type === "Ноутбук") {
        color = "#8D53FF"
    } else if (type === "Монитор") {
        color = "#6075F0"
    } else if (type === "Аксессуары") {
        color = "#F96692"
    } else if (type === "Принтеры") {
        color = "#00B8FF"
    }
    return <div style={{backgroundColor: color}} className="tech_info_block">
        {type}
    </div>
}

export const TechListCard = ({tech}: TechListCardPropsType) => {
    const {handleSetCurrentTech} = useContext(TechContext) as TechContextType
    return (
        <Link
            onClick={() => handleSetCurrentTech(tech.id)}
            className={tech.is_delete?"w-[200px] h-[200px] p-4 bg-red-200 rounded-[40px] shadow flex-col" +
                " justify-between items-center inline-flex":"w-[200px] h-[200px] p-4 bg-green-200" +
                " rounded-[40px] shadow flex-col justify-between items-center inline-flex"}
            to={`/tech/${tech.title}`}>
            <TechListType type={tech.type}/>
            <Title title={tech.title}
                   className="w-full text-text_black_dark text-lg text-center font-bold font-['Roboto']"/>
            <Title title={`${tech.description}`} className={"tech_list_title"}/>
        </Link>
    );
};
