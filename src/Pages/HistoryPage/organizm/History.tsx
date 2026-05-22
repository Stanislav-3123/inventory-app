import {Title} from "../../../components/Titles/Title.tsx";
import {HistoryInfo} from "../moleculas/HistoryInfo.tsx";
import {HistoryButtons} from "../moleculas/HistoryButtons.tsx";
import {ItemWrapper} from "../../../components/Wrapper/ItemWrapper.tsx";

export const History = () => {
    return (
        <ItemWrapper path={'/history'}>
                <Title
                    className="w-full text-4xl font-bold text-center"
                    title={"Информация о технике:"}/>
                <HistoryInfo/>
            <HistoryButtons/>
        </ItemWrapper>
    );
}

