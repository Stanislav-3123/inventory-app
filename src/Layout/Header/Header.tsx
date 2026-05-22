import {HeaderLogo} from "./atoms/HeaderLogo.tsx";
import {HeaderLinks} from "./organizm/HeaderLinks.tsx";
import './header.css'

export const Header = () => {
    return (
        <div className="header">
            <HeaderLogo/>
            <div className="header_options">
                <HeaderLinks/>
            </div>
        </div>
    );
};
