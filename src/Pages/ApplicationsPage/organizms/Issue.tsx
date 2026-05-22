import {useContext} from "react"
import {IssueContext} from "../../../Context/issue/IssueContext"
import {IssueContextType} from "../../../Context/issue/IssueContext.types"
import {Title} from "../../../components/Titles/Title"
import {IssueTech} from "../atoms/IssueTech.tsx";
import {Link} from "react-router-dom";

export const Issue = () => {
    const {currentIssue} = useContext(IssueContext) as IssueContextType
    const dateString = `${currentIssue.create_at}`
    const date = new Date(dateString)
    const formattedDate = date.toISOString().slice(0, 10)
    const formattedTime = date.toTimeString().slice(0, 5)
    return <div
        className="w-[640px] h-full items-start justify-between inline-flex bg-white rounded-r-[40px] flex-col p-4">
        <div className="flex items-center flex-col w-full overflow-scroll">
            <div className="flex flex-row justify-between w-full">
                <Title title={`${currentIssue.uuid}`} className={"flex flex-row items-center gap-1"} copy/>
                <div className="flex flex-row items-center gap-1">
                    <Title title={formattedDate}
                           className={"text-gray-800 text-base font-medium font-['Roboto Condensed']"}/>
                    <Title title={formattedTime}
                           className={"text-gray-800 text-base font-medium font-['Roboto Condensed']"}/></div>
            </div>
            <div className="w-full">
                <Title title={"Список оборудования на заявку:"}
                       className={"text-gray-800 text-lg font-bold font-['Roboto'] pb-8"}/>
                <div className="flex flex-col gap-2 w-full items-start">
                    {currentIssue.histories.map((history, index) => <IssueTech key={history.id} history={history} index={index}/>)}
                </div>
            </div>
        </div>
        <Link
            to={`/issue/${currentIssue.create_at}/edit`}
            className={"w-full flex self-end h-[51px] px-8 bg-blue-600 rounded-[100px] justify-center items-center  text-white text-base font-bold font-['Roboto']"}>
            Редактировать
        </Link>
    </div>
}