import logo from "../../assets/Logo.png"

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <img
        src={logo}
        alt="MediCare Connect"
        className="w-54 h-36"
      />
    </div>
  );
}

export default Logo;