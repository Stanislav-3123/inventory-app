import {NewUserType} from "../../Context/users/UsersContext.types.ts";

export type ButtonPropsType = {
    type?: "button" | "reset" | "submit"
    title: string
    onClick?: () => void
    className: string

}

export type IdButtonPropsType = {
    type: "button" | "reset" | "submit"
    title: string
    onClick: (id: number) => void
    className: string
    id?: number
}
export type AddUserButtonPropsType = {
    type: "button" | "reset" | "submit"
    title: string
    onClick: (newUser: NewUserType) => void
    className: string
    newUser: NewUserType
}