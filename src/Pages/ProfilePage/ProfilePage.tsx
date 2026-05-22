import React, {useEffect, useState} from 'react';
import {Title} from "../../components/Titles/Title.tsx";
import {StatusBlock} from "../UsersPage/atoms/StatusBlock.tsx";
import {DepartmentBlock} from "../UsersPage/atoms/DepartmentBlock.tsx";
import {UserHistories} from "./atoms/UserHistories.tsx";
import {Button} from "../../components/Buttons/Button.tsx";
import {ReturnButton} from "../../components/Buttons/ReturnButton.tsx";

interface TechHistory {
    id: number;
    tech: string;
    serial_num: string;
    note: string | null;
    status: string;
    status_id: number;
    owner_id: number;
}

interface User {
    id: number;
    login: string;
    email: string;
    name: string;
    lastname: string;
    permission: string;
    departament_id: number;
    departament: string;
    histories_owner: TechHistory[];
    is_active: boolean;
}

interface ApiResponse {
    result: {
        user: User;
    };
}


const ProfilePage: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await fetch('/api/user/me');
                if (!response.ok) {
                    console.log(response);
                }
                const data: ApiResponse = await response.json();
                setUser(data.result.user);
            } catch (err: any) {
                setError(err.message || 'An error occurred');
            } finally {
                setLoading(false);
            }
        };
        fetchUserData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            {user && (
                <div
                    className="border-back_black_dark fixed w-full h-full inset-0 flex flex-row gap-px items-start justify-start z-30 bg-black bg-opacity-40">

                    <div
                        className="w-[640px] h-full p-8 bg-white rounded-r-[40px] flex-col items-start inline-flex justify-between">
                        <div>
                            <Title className={"text-black text-4xl pb-6 font-bold font-['Roboto']"}
                                   title={"Личный Кабинет"}/>
                            <div className="flex flex-row justify-between w-full h-fit">
                                <Title
                                    className={"w-96 text-neutral-800 text-[32px] font-bold font-['Roboto']"}
                                    title={`${user.name} ${user.lastname}`}/>
                                <Title
                                    title={`${user.email}`}
                                    className={"text-gray-700 flex gap-1 items-center"}/>
                            </div>
                            <div className="w-full h-7 justify-between items-center inline-flex">
                                <StatusBlock status={user.is_active}/>
                                <DepartmentBlock department={user.departament}/>
                            </div>
                            <div className={"pt-[50px] w-[576px] h-fit flex flex-col gap-2 justify-center"}>
                                <Title title={"Моя техника:"}
                                       className={"text-gray-800 text-lg font-bold font-['Roboto']"}/>
                                {user.histories_owner?.map((h, index) => (
                                    <UserHistories count={index} key={h.id} history={h}/>
                                ))}
                            </div>
                        </div>
                        <div>
                            <Button
                                className={"w-[576px] flex self-end h-[51px] px-8 bg-accent rounded-[100px] justify-center items-center gap-2.5 text-white text-base font-bold font-['Roboto']"}
                                title={"Редактировать"}/>
                        </div>
                    </div>
                    <ReturnButton to={'/issue'}/>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;