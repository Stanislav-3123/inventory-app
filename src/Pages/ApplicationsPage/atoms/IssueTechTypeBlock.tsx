type IssueTechTypeBlockPropsType = {
    type: string
}
export const IssueTechTypeBlock = ({type}: IssueTechTypeBlockPropsType) => {
    let color = "#fff"
    if (type ===  	"Ноутбук") {
        color = "#8D53FF";
    } else if (type === "Монитор") {
        color = "#6075F0";
    } else if (type === "Другое") {
        color = "#0a0a0a";
    } else if (type === "Аксессуары") {
        color = "#F96692";
    }
    return <div
        style={{backgroundColor: color}}
        className="tech_type_block">
        {type}
    </div>
}
