import './buttons.css'
import {MouseEventHandler} from "react";
type AddBtnProps = {
    title: string
    onClick: MouseEventHandler<HTMLDivElement>
}
export const AddBtn = ({title, onClick}: AddBtnProps) => {
    return (
        <div
            onClick={onClick}
            className="add-btn">
            {title}
        </div>
    );
};
