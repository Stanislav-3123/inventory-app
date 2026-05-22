import { useContext } from "react"
import { TechContext } from "../../../Context/tech/TechContext"
import { TechContextType } from "../../../Context/tech/TechContext.types"

type TechTypeBlockPropsType = {
    typeId: number
    onClick?: (techId: number) => void
}

export const TechTypeBlock = ({typeId}: TechTypeBlockPropsType) => {
	const {handleSetNewTechType} = useContext(TechContext) as TechContextType
    let color = "#fff"
    if (typeId ===  	1) {
        color = "#8D53FF";
    } else if (typeId === 2) {
        color = "#6075F0";
    } else if (typeId === 3) {
        color = "#040404";
    } else if (typeId === 4) {
        color = "#F96692";
    }  else if (typeId === 5) {
        color = "#00B8FF";
    } else if (typeId === 0) {
        color = "#111";
    }
   let type = ""
	if (typeId === 1) {
		type = "Ноутбук";
  } else if (typeId === 2) {
	type =  "Монитор";
  } else if (typeId === 3) {
	type = "Другое";
  }  else if (typeId === 4) {
        type = "Аксессуары";
    }  else if (typeId === 5) {
        type = "Принтеры";
    } else if (typeId === 0) {
        type = "Все";
    }
    return <div
        onClick={()=>handleSetNewTechType(typeId)}
        style={{backgroundColor: color}}
        className="tech_type_block">
        {type}
    </div>
}