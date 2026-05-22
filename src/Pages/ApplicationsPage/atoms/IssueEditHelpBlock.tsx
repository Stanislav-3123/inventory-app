import {Title} from "../../../components/Titles/Title.tsx";

export const IssueEditHelpBlock = () => {
    return (<div
        className="bg-white flex flex-col items-start justify-start h-full w-[360px] p-4 gap-6 rounded-[40px]">
        <Title className={"text-xl p-4 font-bold font-['Roboto'] text-back_black_dark"}
               title={"Инструкция по прикреплению техники к заявке"}/>
        <div className="flex flex-row items-start w-full">
            <div className="self-end">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path id="Subtract" d="M20 0V20H0C11.0457 20 20 11.0459 20 0Z" fill="#F9F9F9"/>
                </svg>
            </div>
            <div
                className="w-full h-fit p-8 bg-stone-50 rounded-tl-[20px] rounded-tr-[20px] rounded-br-[20px] justify-start items-start gap-2.5 inline-flex flex-col">
                <Title className={"font-bold"} title={"Статус:"}/>
                <Title className={""} title={"1 - Резерв"}/>
                <Title className={""} title={"2 - Закреплено"}/>
                <Title className={""} title={"3 - Списано"}/>
                <Title className={""} title={"4 - Другой отдел"}/>
            </div>
        </div>

    </div>)
}