type ClearButtonPropsType = {
    onClick: () => void
    className: string
    title: string
}

export const ClearButton = ({onClick, className, title}: ClearButtonPropsType) => {
    return (
        <div
            onClick={onClick}
            className={className}>
            {title}
        </div>
    );
};
