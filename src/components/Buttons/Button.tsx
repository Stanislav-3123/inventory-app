import {ButtonPropsType} from "./buttons.types.ts";

export const Button = (
    {
        type,
        title,
        onClick,
        className
    }: ButtonPropsType) => <button
    type={type}
    onClick={onClick}
    className={className}>
    {title}
</button>