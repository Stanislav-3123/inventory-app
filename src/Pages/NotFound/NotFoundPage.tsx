import {Link} from "react-router-dom";
import {Title} from "../../components/Titles/Title.tsx";
import {Button} from "../../components/Buttons/Button.tsx";

export const NotFoundPage = () => {
    return (
        <Link className={"p-8 flex flex-row gap-5"} to={"/issue"}>
            <Title className={"title_page_text"} title={"Упс... Страница не найдена"}/><Button title={"Вернуться на главную"} className={"login_button"}/>
        </Link>
    )
}