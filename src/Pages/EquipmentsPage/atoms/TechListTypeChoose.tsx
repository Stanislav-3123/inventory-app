type TechListTypeChoose = {
    typeId: string
}
export const TechListTypeChoose = ({typeId}: TechListTypeChoose) => {
    let color = "#fff"
    if (typeId === "Другое") {
        color = "#000"
    } else if (typeId === "Ноутбук") {
        color = "#8D53FF"
    } else if (typeId === "Монитор") {
        color = "#6075F0"
    } else if (typeId === "Аксессуары") {
        color = "#F96692"
    } else if (typeId === "Принтеры") {
        color = "#00B8FF"
    }
    return <div

        style={{backgroundColor: color}} className="tech_info_block">
        {typeId}
    </div>
}