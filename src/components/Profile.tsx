import { NavLink, Outlet } from "react-router-dom";

const Profile = () => {
  const arr = [1, 2, 3, 4, 5];
  return (
    <div className="flex gap-9">
      <div className="flex flex-col">
        {" "}
        {arr.map((item) => (
          <NavLink
            to={`/profile/${item}`}
            key={item}
            className={({ isActive }) => {
              return isActive ? "text-green-500" : "";
            }}
          >
            Profile {item}
          </NavLink>
        ))}
      </div>
      <div>
        <Outlet />
      </div>
    </div>
  );
};
export default Profile;
