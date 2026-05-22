import { NewTechInput } from "../atoms/NewTechInput.tsx";
import { NewTechType } from "../atoms/NewTechType.tsx";
import { useContext } from "react";
import { TechContext } from "../../../Context/tech/TechContext.tsx";
import { TechContextType } from "../../../Context/tech/TechContext.types.ts";

export const AddTechForm = () => {
  const {
    handleSetNewTechTitle,
    newTechTitle,
    handleSetNewTechDescription,
    newTechDescription,
    newTechType,
  } = useContext(TechContext) as TechContextType;
  return (
    <div className="AddTechForm">
      <NewTechInput
        error={false}
        type={"text"}
        onChange={(e) => handleSetNewTechTitle(e.target.value)}
        placeholder={"Название"}
        value={newTechTitle}
        className={"add_tech_input"}
        autofocus
        label={"Название техники"}
      />
      <NewTechInput
        error={false}
        type={"text"}
        placeholder={"Описание"}
        onChange={(e) => handleSetNewTechDescription(e.target.value)}
        value={newTechDescription}
        className={"add_tech_input"}
        label={"Описание техники"}
      />
      <NewTechType
        className={""}
        type={""}
        error={false}
        value={newTechType}
        label={"Тип Техники"}
        typeId={newTechType}
       labelClassName={"edit_input_label"}/>
    </div>
  );
};
