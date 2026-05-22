import {Title} from "../../../components/Titles/Title.tsx";

export const LoginFormTitle = () => {
    return <div className="login_titles_container">
        <Title className={"login_form_title"} title={"Авторизируйтесь"}/>
        <Title
            className={"login_form_helper"}
            title={"Используйте логин и пароль для входа"}
        />
    </div>
}