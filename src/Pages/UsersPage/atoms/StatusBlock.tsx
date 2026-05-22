import {Title} from "../../../components/Titles/Title.tsx";

type StatusBlockPropsType = {
    status: boolean | undefined
}
export const StatusBlock = ({status}: StatusBlockPropsType) => {
    return <div className={"user_status_block"}>
        <div className={status ? "true_status_icon" : "false_status_icon"}/>
        <Title className={"status_title"} title={status ? "Работает" : "Не работает"}/>
    </div>
}