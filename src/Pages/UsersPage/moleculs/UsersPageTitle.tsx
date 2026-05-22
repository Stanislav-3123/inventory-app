import {Title} from "../../../components/Titles/Title.tsx"
import {AddItemButton} from "../../../Layout/Header/moleculs/AddItemButton.tsx"

type UsersPageTitlePropsType = {
    usersCount: number
}
const UsersPageTitle = ({usersCount}: UsersPageTitlePropsType) => {
    return <div className="flex flex-row justify-between items-center w-full">
        <div className="flex items-center gap-[10px]">
        <Title
            title={"Сотрудники"}
            className={"users_title_page_text"}/>
        <Title
            title={usersCount}
            className={"users_title_page_count"}/>
        </div>
        <AddItemButton
            title="Добавить пользователя"
            className="header_link"
            buttonClassName={""}
            to={'/addUser'}/>
    </div>
}

export default UsersPageTitle;