import {Header} from "./Layout/Header/Header.tsx";
import {NavBar} from "./Layout/NavBar/NavBar.tsx";
import {HookAuthProvider} from "./shared/hooks/useAuth.tsx";
import {AuthContextProvider} from "./Context/auth";
import {IssueContextProvider} from "./Context/issue/IssueContext.tsx";
import {HistoryContextProvider} from "./Context/history/HistoryContext.tsx";
import {TechContextProvider} from "./Context/tech/TechContext.tsx";
import {UsersContextProvider} from "./Context/users/UsersContext.tsx";
import {Route, Routes} from "react-router-dom";
import {ProtectedRoute} from "./Pages/ProtectedRoute.tsx";
import {NotFoundPage} from "./Pages/NotFound/NotFoundPage.tsx";
import {IssuesPage} from "./Pages/ApplicationsPage/IssuesPage.tsx";
import {CurrentIssue} from "./Pages/ApplicationsPage/organizms/CurrentIssue.tsx";
import {TechPage} from "./Pages/EquipmentsPage/TechPage.tsx";
import {AddTechPage} from "./Pages/AddTechPage/AddTechPage.tsx";
import {UsersPage} from "./Pages/UsersPage/UsersPage.tsx";
import {IssueEdit} from "./Pages/ApplicationsPage/organizms/IssueEdit.tsx";
import {UserPage} from "./Pages/UsersPage/organizms/UserPage.tsx";
import {AddUserPage} from "./Pages/AddUserPage/AddUserPage.tsx";
import {HistoriesPage} from "./Pages/HistoryPage/HistoriesPage.tsx";
import {OffBoardingPage} from "./Pages/OffBoardingPage/OffBoardingPage.tsx";
import {TechInfoCard} from "./Pages/EquipmentsPage/organizms/TechInfoCard";
import Preloader from "./components/Preloader/Preloader.tsx";
import {PreloaderContextProvider} from "./Context/preloader/PreloaderContext.tsx";
import LoginPage from "./Pages/LoginPage/LoginPage.tsx";
import ProfilePage from "./Pages/ProfilePage/ProfilePage.tsx";
import {History} from "./Pages/HistoryPage/organizm/History.tsx";

export const App = () => {
    return <HookAuthProvider>
        <PreloaderContextProvider>
            <AuthContextProvider>
                <IssueContextProvider>
                    <HistoryContextProvider>
                        <TechContextProvider>
                            <UsersContextProvider>
                                <div className="flex flex-col items-start w-full h-screen">
                                    <Header/>
                                    <div className="flex flex-row w-full h-full">
                                        <NavBar/>
                                        <div className="w-full bg-back_gray_dark">
                                            <Preloader/>
                                            <Routes>
                                                <Route
                                                    index
                                                    element={<LoginPage/>}/>
                                                <Route
                                                    path={'/issue'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <IssuesPage/>
                                                        </ProtectedRoute>
                                                    }/>
                                                <Route
                                                    path={'/issue/:id'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <CurrentIssue/>
                                                        </ProtectedRoute>
                                                    }/>
                                                <Route
                                                    path={'/issue/:id/edit'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <IssueEdit/>
                                                        </ProtectedRoute>
                                                    }/>
                                                <Route
                                                    path={'/tech/:id'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <TechInfoCard/>
                                                        </ProtectedRoute>
                                                    }/>
                                                <Route
                                                    path={'/tech'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <TechPage/>
                                                        </ProtectedRoute>
                                                    }/>
                                                <Route
                                                    path={'/history'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <HistoriesPage/>
                                                        </ProtectedRoute>
                                                    }/>
                                                <Route
                                                    path={'/history/:id'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <History/>
                                                        </ProtectedRoute>
                                                    }/>
                                                <Route
                                                    path={'/addTech'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <AddTechPage/>
                                                        </ProtectedRoute>}/>
                                                <Route
                                                    path={'/addUser'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <AddUserPage/>
                                                        </ProtectedRoute>}/>
                                                <Route
                                                    path={'/user'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <UsersPage/>
                                                        </ProtectedRoute>
                                                    }/>
                                                <Route
                                                    path={'/user/:id'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <UserPage/>
                                                        </ProtectedRoute>
                                                    }/>
                                                <Route
                                                    path={'/offBoarding'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <OffBoardingPage/>
                                                        </ProtectedRoute>
                                                    }/>
                                                <Route
                                                    path={'/profile'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <ProfilePage/>
                                                        </ProtectedRoute>
                                                    }/>
                                                <Route
                                                    path={'*'}
                                                    element={
                                                        <ProtectedRoute>
                                                            <NotFoundPage/>
                                                        </ProtectedRoute>
                                                    }/>
                                            </Routes>
                                        </div>
                                    </div>
                                </div>
                            </UsersContextProvider>
                        </TechContextProvider>
                    </HistoryContextProvider>
                </IssueContextProvider>
            </AuthContextProvider>
        </PreloaderContextProvider>
    </HookAuthProvider>
}
