import {NavBarLink} from "./moleculs/NavBarLink.tsx";
import {links} from "./links.ts";
import './navbar.css'

export const NavBar = () => {
    return (
            <nav className="nav_bar">
                {links.map(l => (
                    <NavBarLink key={l.id} svg={<l.svg/>} title={l.title} to={l.href} className={"nav_bar_link"}/>
                ))}
            </nav>
    );
};
