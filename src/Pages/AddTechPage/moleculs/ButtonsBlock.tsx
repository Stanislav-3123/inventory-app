import {ClearButton} from "../../../components/Buttons/ClearButton.tsx";
import {SaveButton} from "../../../components/Buttons/SaveButton.tsx";
import {useContext} from "react";
import {TechContext} from "../../../Context/tech/TechContext.tsx";
import {TechContextType} from "../../../Context/tech/TechContext.types.ts";

export const ButtonsBlock = () => {
    const {
        newTechTitle, newTechDescription, newTechType, handleSetNewTechDescription,
        handleSetNewTechTitle, handleSetNewTechType
    } = useContext(TechContext) as TechContextType;

    async function addTech(newTechTitle: string, newTechDescription: string, newTechType: number) {
        return fetch(`/api/tech/`, {
            method: "POST",
            headers: {
                accept: "application/json",
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: newTechTitle,
                description: newTechDescription,
                type_id: newTechType
            })
        });
    }

    const handleAddNewTech = async () => {
        try {
            const response = addTech(newTechTitle, newTechDescription, newTechType);
            console.log(response)
            if ((await response).ok) {
					handleSetNewTechTitle('')
                handleSetNewTechDescription('')
                handleSetNewTechType(0)
            }
        } catch (error) {
            console.error("error:", error);
        }
    }
    return (
        <div className="buttons_block">
            <SaveButton className={"save_blue_button"} title={"Сохранить"} onClick={handleAddNewTech}/>
            <ClearButton className={"clear_button"} title={"Сбросить изменения"} onClick={() => null}/>
        </div>
    );
};
