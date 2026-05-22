import {Title} from "../../../components/Titles/Title.tsx";
import {useContext} from "react";
import {TechContextType} from "../../../Context/tech/TechContext.types.ts";
import {TechContext} from "../../../Context/tech/TechContext.tsx";


const TechPageTitle = () => {
    const {allTech} = useContext(TechContext) as TechContextType
    return (
        <div className="flex flex-row gap-[10px] items-center">
            <Title title={"Шаблоны техники"} className={"tech_title_page_text"}/>
            <div
                className="tech_title_page_count">
                {allTech.length}
            </div>
        </div>
    );
};

export default TechPageTitle;