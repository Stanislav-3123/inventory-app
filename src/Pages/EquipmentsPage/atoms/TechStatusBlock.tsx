type TechStatusBlockPropsType = {
    statusId?: number
    handleOpenStatusChooseBlock?: () => void
}
export const TechStatusBlock = ({statusId, handleOpenStatusChooseBlock}: TechStatusBlockPropsType) => {
    let color = "#fff";
    if (statusId === 4) {
        color = "#8D53FF";
    } else if (statusId === 2) {
        color = "#FFA500";
    } else if (statusId === 3) {
        color = "#FF1744";
    } else if (statusId === 1) {
        color = "#76FF03";
    } else if (statusId === 0) {
        color = "#AAA";
    }
    let status = ""
    if (statusId === 4) {
        status = "Передано в другой офис";
    } else if (statusId === 2) {
        status = "Закреплено";
    } else if (statusId === 3) {
        status = "Списано";
    } else if (statusId === 1) {
        status = "Резерв";
    } else if (statusId === 0) {
        status = "Укажите статус";
    }

    return <div onClick={handleOpenStatusChooseBlock} className="tech_status_block">
        {statusId ? <div style={{backgroundColor: color}}
             className="status_color"
        /> : null}
        {status}
    </div>
}

