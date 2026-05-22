type FilterButtonType = {
    title: string,
    setFilter: (title: string) => void;
    filter: string;
}
export const FilterButton = ({title, setFilter, filter}: FilterButtonType) => {
    return (
        <button onClick={() => setFilter(title)}
                className={filter === title ?
                    "filter_button_active"
                    : "filter_button"}>
            {title}

        </button>
    );
};