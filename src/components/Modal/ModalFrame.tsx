import React from "react";
import './modal.css'

type ModalFramePropsType = {
    children?: React.ReactNode;
}

export const ModalFrame = ({children}: ModalFramePropsType) => {
    return <div className="ModalFrame">
        {children}
    </div>
}