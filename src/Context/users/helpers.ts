import {departments} from "../../consts/departments.ts";

export const getStatusFilters = (): string[] => {
    const usersStatusFilters: string[] = [];
    departments.forEach((u) => {
        if (!usersStatusFilters.includes(u.title)) {
            usersStatusFilters.push(u.title);
        }
    });
    return ["Все", ...usersStatusFilters];
}
