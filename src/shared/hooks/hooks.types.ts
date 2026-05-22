import {ReactNode} from "react";

export interface IProps {
    children: ReactNode
}

export interface CProps {
    loginAuth?: (data: string) => void;
    logout?: () => void;
    isAuthUser?: boolean
    handleSetIsAuthUser?: () => void
}