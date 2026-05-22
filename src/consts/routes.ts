
import {IssuesPage} from "../Pages/ApplicationsPage/IssuesPage.tsx";
import {CurrentIssue} from "../Pages/ApplicationsPage/organizms/CurrentIssue.tsx";
import {TechPage} from "../Pages/EquipmentsPage/TechPage.tsx";
import {AddTechPage} from "../Pages/AddTechPage/AddTechPage.tsx";
import {UsersPage} from "../Pages/UsersPage/UsersPage.tsx";
import {NotFoundPage} from "../Pages/NotFound/NotFoundPage.tsx";
import LoginPage from "../Pages/LoginPage/LoginPage.tsx";
import ProfilePage from "../Pages/ProfilePage/ProfilePage.tsx";

export const publicRoutes = [
    {element: LoginPage, path: "/", protected: false},
    {element: IssuesPage, path: "issue", protected: true},
    {element: CurrentIssue, path: "issue/:id", protected: true},
    {element: TechPage, path: "tech", protected: true},
    {element: AddTechPage, path: "addTech", protected: true},
    {element: UsersPage, path: "user", protected: true},
    {element: ProfilePage, path: "profile", protected: true},
    {element: NotFoundPage, path: "*", protected: true},
]