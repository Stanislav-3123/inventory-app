import {Link} from "react-router-dom";
import {PersonalAreaSVG} from "../../../components/accets/SVG/PersonalAreaSVG.tsx";
import {HeaderLinkPropsType} from "../Header.types.ts";


export const PersonalAreaLink = ({title, className, to}: HeaderLinkPropsType) => {

    return (
        <Link
            className={className} to={to}>
            {title}
            <PersonalAreaSVG/>
        </Link>
    );
};
