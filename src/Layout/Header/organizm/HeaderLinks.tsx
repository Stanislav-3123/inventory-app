import { AddItemButton } from "../moleculs/AddItemButton.tsx";
import { PersonalAreaLink } from "../atoms/PersonalAreaLink.tsx";
import { LogoutButton } from "../../../components/Buttons/LogoutButton.tsx";
import { logout } from "../../../api/user.ts";
import { useNavigate } from "react-router-dom";

export const HeaderLinks = () => {
  const navigate = useNavigate();
  const handleLogout = async () => {
      localStorage.clear()
      logout().then(() => navigate("/"))
  };
  return (
    <div className="flex flex-row gap-2 w-auto justify-center items-center">
      <AddItemButton
        title="Добавить шаблон"
        className="header_link"
        buttonClassName={""}
       to={'/addTech'}/>
      <PersonalAreaLink
        className="header_link_personal_area"
        to="/profile"
        title={""}
      />
      <LogoutButton
        title={"Выйти"}
        className={"w-fit h-fit bg-accent text-white p-2 rounded-[40px] text-xl font-bold"}
        onClick={handleLogout}
      />
    </div>
  );
};
