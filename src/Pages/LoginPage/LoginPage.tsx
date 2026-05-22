import "./LoginForm.css";
import {BGLogo} from "../../components/accets/SVG/BGLogo.tsx";
import {LogoDT} from "../../components/accets/SVG/LogoDT.tsx";
import {useContext, useState} from "react";
import {getUserProfile, login} from "../../api/user.ts";
import {LoginFormTitle} from "./atoms/LoginFormTitle.tsx";
import {useAuth} from "../../shared/hooks/useAuth.tsx";
import {UsersContext} from "../../Context/users/UsersContext";
import {ProfileType, UsersContextType} from "../../Context/users/UsersContext.types";
import {useNavigate} from "react-router-dom";

const LoginPage = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const {loginAuth} = useAuth()
    const navigate = useNavigate()
    const {autoSetActiveProfile} = useContext(UsersContext) as UsersContextType
    const handleSubmit = async () => {
        if (loginAuth) loginAuth(username)
        try {
            const response = await login(username, password)
            if (response.status === 200) {
                getUserProfile().then((value: ProfileType) => autoSetActiveProfile(value))
                navigate("/user")
            } else if (response.status != 200) {
                alert(`${response.status}`)
                setUsername("")
                setPassword("")
            }
        } catch (error) {
            console.error("Login error:", error)
        }
    }
    return (
        <div className="login_page">
            <LogoDT/>
            <BGLogo/>
            <div className="login-form-modal">
                <LoginFormTitle/>
                <form onSubmit={handleSubmit} className="form">
                    <input
                        className="login_form_input"
                        type="text"
                        placeholder="Логин"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        className="login_form_input"
                        type="password"
                        placeholder="Пароль"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit"
                            className="mt-2 w-full h-[41px] px-8 bg-accent text-white text-base font-bold font-['Roboto'] rounded-[100px] justify-center items-center gap-2.5 inline-flex cursor-pointer">Войти
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;