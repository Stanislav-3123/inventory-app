import {useContext, useState} from 'react';
import {ModalFrame} from "../../../components/Modal/ModalFrame";
import {HelpBlock} from "../../UsersPage/atoms/HelpBlock";
import {ReturnButton} from "../../../components/Buttons/ReturnButton";
import {Title} from "../../../components/Titles/Title";
import {TechContextType} from "../../../Context/tech/TechContext.types";
import {TechContext} from "../../../Context/tech/TechContext";
import "../techPage.css";

export const TechInfoCard = () => {
    const {currentTech, handleChangeTechStatus} = useContext(TechContext) as TechContextType
    const [editTechTitle, setEditTechTitle] = useState<string>(currentTech.title)
    const [editDescriptionTech, setEditDescriptionTech] = useState<string>(currentTech.description)
    // const [editTechType, setEditTechType] = useState<string>(currentTech.type)
    return (
        <ModalFrame>
            <div
                className="w-[640px] h-full items-start gap-4 justify-between inline-flex bg-white rounded-r-[40px] flex-col p-4">
                <div className={"flex flex-col justify-center items-center w-full"}>
                    <Title title={currentTech.title} className={"font-bold text-2xl"}/>
                    <Title title={currentTech.description} className={"font-bold text-base"}/>
                </div>
                <div className={"w-full flex flex-col gap-4"}>
                    <input className={"add_input"} type="text" value={editTechTitle}
                           onChange={(e) => setEditTechTitle(e.target.value)}/>
                    <input className={"add_input"} type="text" value={editDescriptionTech}
                           onChange={(e) => setEditDescriptionTech(e.target.value)}/>
                    <div></div>
                </div>
                <div className={"flex flex-row w-full gap-8"}>
                    <button type="reset" onClick={() => handleChangeTechStatus(currentTech.id)}
                            className={`w-full h-[41px] px-8 ${currentTech.is_delete ? "bg-green-500" : "bg-red-500"} text-white text-base font-bold font-['Roboto'] rounded-[100px] justify-center items-center gap-2.5 inline-flex cursor-pointer`}>
                        {currentTech.is_delete ? "Активировать" : "Деактивировать"}
                    </button>
                    <button type="reset" onClick={() => handleChangeTechStatus(currentTech.id)}
                            className={"w-full h-[41px] px-8 bg-accent text-white text-base font-bold font-['Roboto'] rounded-[100px] justify-center items-center gap-2.5 inline-flex cursor-pointer"}>
                        {"Редактировать шаблон"}
                    </button>
                </div>
            </div>
            <HelpBlock
                title={"Инфо о шаблоне:"}
                description={`Возможность изменить статус шаблона`}
            />
            <ReturnButton to={"/tech"}/>
        </ModalFrame>
    );
};
