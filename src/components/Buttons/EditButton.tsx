type EditButtonPropsType = {
    onClick: () => void
    title: string
    className: string
}
export const EditButton = ({title, onClick, className}: EditButtonPropsType) => {
    return <div onClick={onClick} className={className}>{title}</div>
};
