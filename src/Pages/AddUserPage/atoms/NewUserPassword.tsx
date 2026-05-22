type NewTechInputPropsType = {
    error: boolean
    autofocus?: boolean
    onChange: (e: any) => void
    type: string
    value: string | number
    label: string
    className: string
    placeholder: string
}
export const NewUserPassword = ({error, autofocus, onChange, type, value, label, placeholder}: NewTechInputPropsType) => {
    return (
        <div className="add-tech-title-input">
            <div className={error ? "edit_input_label_error" : "edit_input_label"}>{label}</div>
            <input
                placeholder={placeholder}
                autoFocus={autofocus}
                type={type}
                onChange={onChange}
                className="edit_input"
                value={value}/>
        </div>
    );
}
