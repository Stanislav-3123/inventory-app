import {Dispatch, ReactNode, SetStateAction} from "react";

export interface AuthContextProviderInterface  {
    children: ReactNode
}

export type AuthContextType = {
    setIsAuth: Dispatch<SetStateAction<boolean>>
    isAuth: boolean
    setPassword: Dispatch<SetStateAction<string>>
    setUsername: Dispatch<SetStateAction<string>>
    loginAuth?: (data: string) => void;
    logout?: () => void;
    username: string
    password: string
}
