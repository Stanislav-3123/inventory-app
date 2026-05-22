import {useContext} from "react";
import {TechContext} from "../../../Context/tech/TechContext.tsx";
import {TechContextType} from "../../../Context/tech/TechContext.types.ts";
import {TechTypeFilterButton} from "../atoms/TechTypeFilterButton.tsx";


export const TechTypeFiltersBlock = () => {
    const {allTechTypes, techTypeFilter} = useContext(TechContext) as TechContextType;
    return <div className="techStatusFilters">
        {allTechTypes.map(filter => <TechTypeFilterButton
            key={filter.id}
            title={filter.title}
            filter={techTypeFilter}
        />)}
    </div>
}