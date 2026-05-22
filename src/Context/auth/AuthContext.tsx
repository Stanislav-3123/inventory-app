import {createContext, useState} from "react";
import {AuthContextProviderInterface, AuthContextType} from "./AuthContext.types.ts";

const AuthContext = createContext<AuthContextType | null>(null);

const AuthContextProvider = ({children}: AuthContextProviderInterface) => {
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [isAuth, setIsAuth] = useState<boolean>(false);

    return <AuthContext.Provider
        value={
            {
                isAuth,
                username,
                password,
                setPassword,
                setUsername,
                setIsAuth,
            }
        }>
        {children}
    </AuthContext.Provider>
}

export {AuthContext, AuthContextProvider}
