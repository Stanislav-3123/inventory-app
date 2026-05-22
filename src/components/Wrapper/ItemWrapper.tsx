import {ReactNode} from "react";
import {ReturnButton} from "../Buttons/ReturnButton.tsx";

type WrapperPropsType = {
    children: ReactNode;
    path: string
}
export const ItemWrapper = ({children, path}: WrapperPropsType) => {
    return <div
        className="border-back_black_dark fixed w-full h-full inset-0 flex flex-row gap-px items-start justify-start z-30 bg-black bg-opacity-40">
        <div
            className="w-[640px] h-full p-8 bg-white rounded-r-[40px] flex-col items-start inline-flex justify-between">
            {children}
        </div>
        <ReturnButton to={path}/>
    </div>
}