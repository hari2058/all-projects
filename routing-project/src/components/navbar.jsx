import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-black p-4 text-white font-bold ">
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "text-red-500 px-4 hover:font-extrabold"
            : "text-white px-4 hover:font-extrabold"
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive
            ? "text-red-500 px-4 hover:font-extrabold"
            : "text-white px-4 hover:font-extrabold"
        }
      >
        About
      </NavLink>
      <NavLink
        to="/contact"
        className={({ isActive }) =>
          isActive
            ? "  text-red-500 px-4"
            : "text-white px-4 hover:font-extrabold"
        }
      >
        Contact
      </NavLink>
    </nav>
  );
};

export default Navbar;
