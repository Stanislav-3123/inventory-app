import './buttons.css'
import {MouseEventHandler} from "react";
type DeleteBtnProps = {
    title: string
    onClick: MouseEventHandler<HTMLDivElement>
}
export const DeleteBtn = ({title, onClick}: DeleteBtnProps) => {
    return (
        <div
            onClick={onClick}
            className="delete-btn">
            {title}
        </div>
    );
};
