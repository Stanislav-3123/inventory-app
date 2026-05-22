type DepartmentBlockPropsType = {
    department?: string;
}

export const DepartmentBlock = ({department}: DepartmentBlockPropsType) => {
    let color = "#8D53FF";
    if (department === "Служба персонала") {
        color = "#F96692";
    } else if (department === "Финансово-экономическая служба") {
        color = "#00B8FF";
    } else if (department === "ИТ Отдел") {
        color = "#6075F0";
    } else if (department === "Юридический отдел") {
        color = "#269a1f";
    } else if (department === "ВД 40") {
        color = "#b89e16";
    }
    return <div style={{backgroundColor: color}} className={"user_department_block"}> {department} </div>
}
