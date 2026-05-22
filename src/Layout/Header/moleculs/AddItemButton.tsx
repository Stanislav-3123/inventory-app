import {AddItemIcon} from "../../../components/accets/Icons/AddItemIconPlus.tsx";
import {Link} from "react-router-dom";

export type AddItemButtonPropsType = {
    title: string
    className: string
    buttonClassName: string
    to: string
}

export type ButtonPropsType = {
    title: string
    className: string
}
export const Button = ({title, className}: ButtonPropsType) => {
    return <div className={className}>
        {title}
    </div>
}
export const AddItemButton = ({title, buttonClassName, to}: AddItemButtonPropsType) => {
    return (
        <Link
            to={to}
            className={"add_item_button"}>
            <Button className={buttonClassName} title={title} />
            <AddItemIcon/>
        </Link>
    );
};
