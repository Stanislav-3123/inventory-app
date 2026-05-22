import { Title } from "../../../components/Titles/Title.tsx";
import { NewTechTypeBlock } from "./NewTechTypeBlock.tsx";

type NewTechTypePropsType = {
  error: boolean;
  type: string;
  value: string | number;
  label: string;
  className: string;
  typeId: number;
  labelClassName: string
};
export const NewTechType = ({ error, label, typeId, labelClassName }: NewTechTypePropsType) => {
  return (
    <div className={error ? "add-tech-title-input" : "add-tech-title-input"}>
      <Title className={labelClassName} title={label} />
      <NewTechTypeBlock typeId={typeId} />
    </div>
  );
};
