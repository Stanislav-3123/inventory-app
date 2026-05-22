import TechPageTitle from "./atoms/TechPageTitle.tsx";
import "./techPage.css";
import {FilteredTechList} from "./organizms/FilteredTechList.tsx";
import {TechFiltersBlock} from "./organizms/TechFiltersBlock.tsx";

export const TechPage = () => {
    return (
        <div className="tech_page">
            <TechPageTitle/>
            <TechFiltersBlock/>
            <FilteredTechList/>
        </div>
    );
};
