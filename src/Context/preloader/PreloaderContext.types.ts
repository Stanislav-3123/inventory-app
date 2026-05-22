import {ReactNode} from "react";

export type PreloaderContextType = {
    handleSetLoading: () => void
    loading: boolean
    isModalOpen: boolean
    showPayModal: () => void
}
export type ChildrenPropsType = {
    children: ReactNode
}
