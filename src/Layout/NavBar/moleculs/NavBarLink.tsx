import {NavLink} from "react-router-dom";
import React from "react";

type NavBarLinkPropsType = {
    svg: React.ReactNode
    title: string
    to: string
    className: string
}
export const NavBarLink = ({svg, title, to, className}: NavBarLinkPropsType) => {
    return (
        <NavLink className={className} to={to}>
            {svg}
            {title}
        </NavLink>
    )
}