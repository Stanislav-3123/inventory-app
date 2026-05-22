import {Title} from "../../../components/Titles/Title.tsx";
import {NewTechTypeChooseBlock} from "../../AddTechPage/atoms/NewTechTypeChooseBlock.tsx";
import {useContext} from "react";
import {TechContextType} from "../../../Context/tech/TechContext.types.ts";
import {TechContext} from "../../../Context/tech/TechContext.tsx";

type HelpBlockPropsType = {
    title: string
    description: string
}
export const HelpBlock = ({title, description}: HelpBlockPropsType) => {
    const {
        isOpenTechTypeChooseBlock,
    } = useContext(TechContext) as TechContextType
    return (<div
        className="bg-white flex flex-col items-start justify-start h-full w-[360px] p-8 gap-6 rounded-[40px]">
        <Title className={"text-xl font-bold font-['Roboto'] text-back_black_dark"} title={title}/>
        <div className="flex flex-row items-start">
            <div className="self-end">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path id="Subtract" d="M20 0V20H0C11.0457 20 20 11.0459 20 0Z" fill="#F9F9F9"/>
                </svg>
            </div>
            <div
                className="w-[276px] h-[108px] p-8 bg-stone-50 rounded-tl-[20px] rounded-tr-[20px] rounded-br-[20px] justify-center items-center gap-2.5 inline-flex">
                {description}</div>
        </div>
        {isOpenTechTypeChooseBlock ? <NewTechTypeChooseBlock/> : null}
        {/*{isOpenTechStatusChooseBlock ? <NewStatusChooseBlock/> : null}*/}
    </div>)
}