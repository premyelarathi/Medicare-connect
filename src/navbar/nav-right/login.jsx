
import { Link } from "react-router-dom";

function Login() {
  return (
    <Link
      to="/login"
      className="cursor-pointer rounded-lg bg-red-600 px-6 py-2.5 font-medium text-white hover:bg-red-700"
    >
      Login
    </Link>
  );
}

export default Login;
