import React, {createContext, useState} from "react";
import {ChildrenPropsType, PreloaderContextType} from "./PreloaderContext.types.ts";

const PreloaderContext = createContext<PreloaderContextType | null>(null);

const PreloaderContextProvider: React.FC<{ children: React.ReactNode }> = ({children}: ChildrenPropsType) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const handleSetLoading = () => {
        setLoading(prevState => !prevState);
    }
    const showPayModal = () => {
        setIsModalOpen(prevState => !prevState);
    }
    return <PreloaderContext.Provider
        value={{
            handleSetLoading,
            loading,
            isModalOpen,
            showPayModal
        }}>
        {children}</PreloaderContext.Provider>;
}

export {PreloaderContext, PreloaderContextProvider}
