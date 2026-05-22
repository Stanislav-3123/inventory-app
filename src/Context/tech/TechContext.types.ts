import {ReactNode} from "react";

export type TechType = {
    id: number;
    description: string;
    title: string;
    type: string;
    is_delete: boolean
};
export type NewTechType = {
    id: number
    status_id: number
    owner_id: number | null
    serial_num: string

}
export type TechTypes = {
    id: number;
    title: string;
};
export type TechStatus = {
    id: number;
    title: string;
};

export interface ChildrenPropsType {
    children: ReactNode;
}

export type TechContextType = {
    // handleSetDepartmentFilter: (title: string) => void
    // techStatusFilter: string
    handleChangeTechStatus: (techId: number) => void
    techTypeFilter: string
    handleSetTechTypeFilter: (type: string) => void
    handleSetIsOpenTechTypeChooseBlock: () => void
    isOpenTechTypeChooseBlock: boolean
    isOpenTechStatusChooseBlock: boolean
    handleSetIsOpenTechChooseBlock: () => void
    handleOpenStatusChooseBlock: () => void
    isOpenTechChooseBlock: boolean
    handleSetAllTechTypes: () => void;
    allTech: TechType[];
    handleGetAllTech: () => void;
    currentTech: TechType;
    handleSetCurrentTech: (TechId: number) => void;
    handleGetTechById: (TechId: number) => void;
    handlePutTechById: (TechId: number) => void;
    allTechTypes: TechTypes[];
    allTechStatus: TechStatus[];
    handleSetNewTechTitle: (title: string) => void;
    newTechTitle: string;
    newTechDescription: string;
    newTechType: number;
    handleSetNewTechType: (techId: number) => void;
    handleSetNewTechDescription: (description: string) => void;
    handleSetAllTechStatus: () => void
    filteredTech: TechType[]
    handleSetFilteredTech: () => void
};
