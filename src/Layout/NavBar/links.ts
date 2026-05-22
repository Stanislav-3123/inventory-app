import {ApplicationsLinkIcon} from "./atoms/ApplicationsLinkIcon.tsx";
import {UsersLinkIcon} from "./atoms/UsersLinkIcon.tsx";
import {EquipmentsLinkIcon} from "./atoms/EquiopmentsLinkIcon.tsx";

export const links  = [
    {id: 2, title: "Заявки", href: "/issue", svg: ApplicationsLinkIcon},
    {id: 3, title: "Сотрудники", href: "/user", svg: UsersLinkIcon},
    {id: 4, title: "Шаблоны", href: "/tech", svg: EquipmentsLinkIcon},
    {id: 5, title: "Техника", href: "/history", svg: EquipmentsLinkIcon},
    {id: 5, title: "ОффБординг", href: "/offBoarding", svg: UsersLinkIcon},
]