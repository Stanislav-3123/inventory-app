import ArrowToRight from "../../../components/accets/SVG/ArrowToRight.tsx";

export const DetailsHoverBlock = () => {
    return (
        <div className="relative">
            <div className="show_details_block_app">
                <div className="details_block">
                    <div
                        className="details_button">
                        Подробнее
                    </div>
                    <ArrowToRight/>
                </div>
            </div>
        </div>
    )
}