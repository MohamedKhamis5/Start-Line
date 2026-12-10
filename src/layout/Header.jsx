import { NavLink } from "react-router";

function Header() {
  const styled = ({ isActive }) =>
    `text-sm font-medium ${isActive ? "text-[#006A61]" : "text-[#4B5C70]"}`;
  return (
    <div className="bg-[#FCF9F4] flex p-4 justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 flex items-center justify-center font-bold bg-[#006A61] text-white rounded-xl">
          S
        </div>
        <h1 className="font-bold text-[19px] text-[#10213B] lg:text-2xl tracking-tight">
          Start Line
        </h1>
      </div>
      <div className="flex gap-3 items-center">
        <NavLink to={"/"} className={styled}>
          Explore
        </NavLink>
        <NavLink to={"/saved"} className={styled}>
          Saved
        </NavLink>
      </div>
    </div>
  );
}

export default Header;
