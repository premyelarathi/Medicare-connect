import { useState, useEffect } from "react";
import Logo from "./nav-left/logo";
import Home from "./nav-right/home";
import About from "./nav-right/about";
import Contact from "./nav-right/contact";
import Login from "./nav-right/login";

function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    function updateUser() {
      const token = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");

      if (token && savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    }

    updateUser();

    window.addEventListener("authChanged", updateUser);
    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("authChanged", updateUser);
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  return (
    <nav className="flex items-center justify-between px-8 py-4 shadow-sm font-[Poppins]">
      <Logo />

      <div className="flex items-center gap-8 font-medium">
        <Home />
        <About />
        <Contact />

        {user ? (
          <div className="rounded-full bg-red-50 px-5 py-2 font-semibold text-red-600">
            {user.name || user.fullName || user.username || "User"} ({user.role})
          </div>
        ) : (
          <Login />
        )}
      </div>
    </nav>
  );
}

export default Navbar;