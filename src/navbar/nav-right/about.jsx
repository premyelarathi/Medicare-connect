
import { NavLink } from "react-router-dom";

function About() {
  return (
    <NavLink
      to="/about"
      className={({ isActive }) =>
        `cursor-pointer px-5 py-2 rounded-full transition-all duration-200 ${
          isActive
            ? "bg-red-50 text-red-600 font-semibold"
            : "text-gray-700 hover:bg-red-50 hover:text-red-600"
        }`
      }
    >
      About
    </NavLink>
  );
}

export default About;
