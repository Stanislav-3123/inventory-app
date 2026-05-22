import React, {createContext, useState} from "react";
import {
    TechContextType,
    TechType,
    ChildrenPropsType,
    TechTypes,
    TechStatus,
} from "./TechContext.types";
import {changeTechStatus, getAllTech, getTechId, putTechId} from "../../api/tech";
import {getAllTypes} from "../../api/techType";
import {getAllStatus} from "../../api/techStatus";

const TechContext = createContext<TechContextType | null>(null)
const TechContextProvider: React.FC<{ children: React.ReactNode }> = ({children}: ChildrenPropsType) => {
    const [allTech, setAllTech] = useState<TechType[]>([])
    const [currentTech, setCurrentTech] = useState<TechType>({
        id: 10,
        description: "1",
        title: "1",
        type: "Другое",
        is_delete: false
    })
    const [allTechTypes, setAllTechTypes] = useState<TechTypes[]>([
        {
            "title": "Все",
            "id": 0
        },
        {
            "title": "Ноутбук",
            "id": 1
        },
        {
            "title": "Монитор",
            "id": 2
        },
        {
            "title": "Другое",
            "id": 3
        },
        {
            "title": "Аксессуары",
            "id": 4
        },
        {
            "title": "Принтеры",
            "id": 5
        }
    ])
    const [allTechStatus, setAllTechStatus] = useState<TechTypes[]>([
        {
            "title": "Все",
            "id": 0
        },
        {
            "title": "Закреплено",
            "id": 2
        },
        {
            "title": "Резерв",
            "id": 1
        },
        {
            "title": "Списано",
            "id": 3
        },
        {
            "title": "Передано в другой отдел",
            "id": 4
        }
    ])
    const [techTypeFilter, setTechTypeFilter] = useState<string>("Все")
    const [isOpenTechChooseBlock, setIsOpenTechChooseBlock] = useState<boolean>(false)
    const [isOpenTechTypeChooseBlock, setIsOpenTechTypeChooseBlock] = useState<boolean>(false)
    const [isOpenTechStatusChooseBlock, setIsOpenTechStatusChooseBlock] = useState<boolean>(false)
    const [newTechDescription, setNewTechDescription] = useState<string>("")
    const [newTechTitle, setNewTechTitle] = useState<string>("")
    const [newTechType, setNewTechType] = useState<number>(0)
    const [filteredTech, setFilteredTech] = useState<TechType[]>(allTech)
    const handleSetTechTypeFilter = (type: string) => {
        setTechTypeFilter(type)
        if (type === "Все") {
            setFilteredTech(allTech)
        } else if (type === "Ноутбук") {
            const typeFilteredTech: TechType[] = allTech.filter(tech => tech.type === type)
            setFilteredTech(typeFilteredTech)
        } else if (type === "Монитор") {
            const typeFilteredTech: TechType[] = allTech.filter(tech => tech.type === type)
            setFilteredTech(typeFilteredTech)
        } else if (type === "Другое") {
            const typeFilteredTech: TechType[] = allTech.filter(tech => tech.type === type)
            setFilteredTech(typeFilteredTech)
        } else if (type === "Аксессуары") {
            const typeFilteredTech: TechType[] = allTech.filter(tech => tech.type === type)
            setFilteredTech(typeFilteredTech)
        } else if (type === "Принтеры") {
            const typeFilteredTech: TechType[] = allTech.filter(tech => tech.type === type)
            setFilteredTech(typeFilteredTech)
        }
    }
    const handleSetIsOpenTechTypeChooseBlock = () => {
        setIsOpenTechTypeChooseBlock(isOpenTechTypeChooseBlock => !isOpenTechTypeChooseBlock)
    }
    const handleSetIsOpenTechChooseBlock = () => {
        setIsOpenTechChooseBlock(!isOpenTechChooseBlock);
    };

    const handleOpenStatusChooseBlock = () => {
        setIsOpenTechStatusChooseBlock(true);
    }
    const handleSetCurrentTech = (techId: number) => {
        //фиксирует выбранную технику и редиректим на стр с Id
        const selectedTech = allTech.find((tech) => tech.id === techId);
        if (selectedTech) setCurrentTech(selectedTech);
    };
    const handleGetAllTech = () => {
        try {
            getAllTech().then((value: TechType[]) => setAllTech(value));
            console.log("successfully fetch all tech")
        } catch (error) {
            console.log("failed to fetch all tech")
        }
    };
    const handleChangeTechStatus = (techId: number) => {
        try {
            changeTechStatus(techId).then(() => alert(`статус шаблона ${techId} изменен`));
            console.log("tech status changed")
        } catch (error) {
            console.log("failed to change tech status")
        }
    };
    const handleGetTechById = (techId: number) => {
        try {
            getTechId(techId).then((techId: number) => {
                alert(`successfully fetch tech ${techId}`);
            });
        } catch (error) {
            alert("failed to fetch status");
        }
        return;
    };
    const handlePutTechById = (techId: number) => {
        try {
            putTechId(techId).then((techId: number) => {
                alert(`successfully fetch tech ${techId}`);
            });
        } catch (error) {
            alert("failed to fetch tech");
        }

        return;
    };
    const handleSetAllTechTypes = () => {
        getAllTypes().then((value: TechTypes[]) => setAllTechTypes(value));
    };
    const handleSetAllTechStatus = () => {
        getAllStatus().then((value: TechStatus[]) => setAllTechStatus(value));
    };
    const handleSetNewTechDescription = (description: string) => {
        setNewTechDescription(description);
    };
    const handleSetNewTechTitle = (title: string) => {
        setNewTechTitle(title);
    };
    const handleSetNewTechType = (typeId: number) => {
        setNewTechType(typeId)
        handleSetIsOpenTechTypeChooseBlock()
    };
    const handleSetFilteredTech = () => {
        const newFilteredTech = filteredTech;
        alert("фильтрация");
        setFilteredTech(newFilteredTech);
    };


    return <TechContext.Provider
        value={{
            handleChangeTechStatus,
            techTypeFilter,
            handleSetTechTypeFilter,
            isOpenTechStatusChooseBlock,
            handleSetIsOpenTechChooseBlock,
            isOpenTechTypeChooseBlock,
            handleOpenStatusChooseBlock,
            handleSetIsOpenTechTypeChooseBlock,
            isOpenTechChooseBlock,
            allTech,
            currentTech,
            handleSetCurrentTech,
            handleGetTechById,
            handlePutTechById,
            handleGetAllTech,
            handleSetAllTechTypes,
            allTechStatus,
            allTechTypes,
            filteredTech,
            handleSetAllTechStatus,
            handleSetNewTechDescription,
            handleSetNewTechTitle,
            handleSetNewTechType,
            newTechDescription,
            newTechTitle,
            newTechType,
            handleSetFilteredTech,
            // handleSetDepartmentFilter,
            // handleSetNewTechStatusId,
            // newTechStatusId,
            // newTechOwnerId,
            // setTechOwnerId,
            // setNewTechStatusId,
            // handleAddDraftTechToIssue,
            // handleClearTech,
            // newTechSerialNum,
            // setTNewTechSerialNum,
            // newTechList,
            // techStatusFilter,
        }}>{children}</TechContext.Provider>
};

export {TechContext, TechContextProvider};
