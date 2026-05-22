
type SaveButtonPropsType = {
    onClick: () => void
    className: string
    title: string
}

export const SaveButton = ({onClick, className, title}: SaveButtonPropsType) => {
    return (
        <div
            onClick={onClick}
            className={className}>
            {title}
        </div>
    );
};
