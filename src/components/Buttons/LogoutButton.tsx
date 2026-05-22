type LogoutButtonPropsType = {
  onClick: (() => void) | undefined;
  className: string;
  title: string;
};

export const LogoutButton = ({
  onClick,
  title,
  className,
}: LogoutButtonPropsType) => {
  return (
    <button type="reset" onClick={onClick} className={className}>
      {title}
    </button>
  );
};
