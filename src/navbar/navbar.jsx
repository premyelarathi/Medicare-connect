
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./nav-left/logo";
import Home from "./nav-right/home";
import About from "./nav-right/about";
import Contact from "./nav-right/contact";
import Login from "./nav-right/login";

function Navbar() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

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
    <nav className="relative flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 sm:py-4 shadow-sm font-[Poppins] bg-white">
      <Logo />

      <div className="hidden md:flex items-center gap-5 lg:gap-8 font-medium">
        <Home />
        <About />
        <Contact />

        {user ? (
          <div className="rounded-full bg-red-50 px-4 lg:px-5 py-2 font-semibold text-red-600 text-sm lg:text-base max-w-xs truncate">
            {user.name || user.fullName || user.username || "User"} ({user.role})
          </div>
        ) : (
          <Login />
        )}
      </div>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden cursor-pointer text-gray-800 p-2"
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={27} /> : <Menu size={27} />}
      </button>

      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg z-50 flex flex-col items-center gap-5 py-6 md:hidden font-medium">
          <div onClick={() => setMenuOpen(false)} className="cursor-pointer">
            <Home />
          </div>

          <div onClick={() => setMenuOpen(false)} className="cursor-pointer">
            <About />
          </div>

          <div onClick={() => setMenuOpen(false)} className="cursor-pointer">
            <Contact />
          </div>

          {user ? (
            <div className="rounded-full bg-red-50 px-5 py-2 text-red-600 text-sm max-w-[90%] truncate">
              {user.name || user.fullName || user.username || "User"} ({user.role})
            </div>
          ) : (
            <div onClick={() => setMenuOpen(false)} className="cursor-pointer">
              <Login />
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
