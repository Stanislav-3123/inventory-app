export const HistoryButtons = () => {
    return <div className="w-full flex flex-row justify-between items-center">
        <button className={"p-3 bg-red-500 text-white rounded-2xl"}>Списать</button>
        <button className={"p-3 bg-yellow-500 text-white rounded-2xl"}>Передать</button>
        <button className={"p-3 bg-fuchsia-500 text-white rounded-2xl"}>Ремонт</button>
        <button className={"p-3 bg-blue-500 text-white rounded-2xl"}>Редактировать</button>
    </div>
}