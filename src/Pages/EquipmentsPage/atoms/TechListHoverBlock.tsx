import ArrowToRight from "../../../components/accets/SVGIcons/ArrowToRight.tsx";

export const TechListHoverBlock = () => {
    return <div className="show_details_block">
        <div className="justify-start items-start flex">
            <div
                className="w-[120px] h-[42px] px-4 bg-sky-100 flex rounded-[100px] justify-center items-center text-blue-600 text-sm font-bold font-['Roboto']">
                Подробнее
            </div>
            <ArrowToRight/>
        </div>
    </div>
}