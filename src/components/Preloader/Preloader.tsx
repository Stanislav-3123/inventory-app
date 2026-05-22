import {useContext} from 'react';
import './preloader.css'
import {PreloaderContext} from "../../Context/preloader/PreloaderContext.tsx";
import {PreloaderContextType} from "../../Context/preloader/PreloaderContext.types.ts";

const Preloader = () => {
    const {loading} = useContext(PreloaderContext) as PreloaderContextType
    return (
        <div className={loading ? "preloader-active" : "preloader-disabled"}>
            <div className="loader"/>
        </div>
    );
};

export default Preloader;