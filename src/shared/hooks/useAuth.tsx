import {createContext, useContext, useState} from "react";
import {useNavigate} from "react-router-dom";
import {CProps, IProps} from "./hooks.types.ts";

const HookAuthContext = createContext<CProps>({});
export const HookAuthProvider = ({children}: IProps) => {
    const navigate = useNavigate()
    const [isAuthUser, setIsAuthUser] = useState<boolean>(false)
    const loginAuth = (data: string) => {
        localStorage.setItem('access_token', data)
        if (localStorage.getItem('access_token')) {
            setIsAuthUser(isAuthUser => !isAuthUser)
            navigate("/profile", {replace: true});
        }
    };

    const logout = () => {
        localStorage.clear()
        setIsAuthUser(isAuthUser => !isAuthUser)
        navigate("/", {replace: true});
    };
    const handleSetIsAuthUser = () => {
        setIsAuthUser(isAuthUser => !isAuthUser)
    }
    const value = {
        loginAuth,
        logout,
        isAuthUser,
        handleSetIsAuthUser
    }
    return <HookAuthContext.Provider value={value}>{children}</HookAuthContext.Provider>;
};

export const useAuth = () => {
    return useContext(HookAuthContext);
};
