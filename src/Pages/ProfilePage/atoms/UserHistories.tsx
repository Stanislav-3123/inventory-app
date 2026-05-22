import {Title} from "../../../components/Titles/Title.tsx";
import {HistoryType} from "../../../Context/history/HistoryContext.types.ts";

type Props = {
    history: HistoryType
    count: number
}
export const UserHistories = ({history, count}: Props) => {
    return (
        <div className={"flex flex-row gap-16 border rounded-[30px] p-2 w-full"}>
            <Title title={`${count + 1}.`} className={"p-2 font-bold rounded-[40px] bg-white w-[30px]"}/>
            <div className={"flex flex-row justify-between w-full"}>
                <Title
                    className={"p-2 font-bold rounded-[40px] bg-white self-start"}
                    title={history.tech}/>
                <Title title={history.serial_num} className={"p-2 font-bold rounded-[40px] bg-white"}/>
            </div>
        </div>
    );
};
