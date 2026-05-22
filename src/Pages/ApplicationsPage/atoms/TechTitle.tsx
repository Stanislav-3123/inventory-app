import {useContext} from "react";
import {TechContext} from "../../../Context/tech/TechContext.tsx";
import {TechContextType} from "../../../Context/tech/TechContext.types.ts";
import {IssueTechTypeBlock} from "./IssueTechTypeBlock.tsx";

type TechTitlePropsType = {
    techId: number
    className: string
}
export const TechTitle = ({techId, className}: TechTitlePropsType) => {
    const {allTech,} = useContext(TechContext) as TechContextType
    const title = allTech.find(title => title.id === techId)
    if (title) {
        return <div className={className}>
            <IssueTechTypeBlock type={title.type}/>
            <div className={"text-gray-800 text-xl font-normal font-['Roboto']"}>{title.title}</div>
        </div>
    }
}