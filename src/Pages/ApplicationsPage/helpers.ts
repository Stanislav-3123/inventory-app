import { TechType } from "../../Context/tech/TechContext.types"

export const getTechById = (allTech: TechType[], techId: string) => {
	return  allTech.find(tech => tech.title === techId)
} 