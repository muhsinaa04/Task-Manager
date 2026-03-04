import { Link } from "react-router-dom";

function AuthNavbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black/60 backdrop-blur-md text-white p-4 z-50">
      <div className="flex justify-center gap-10 font-semibold text-lg">
        <Link to="/" className="hover:text-green-400 transition">
          Sign Up
        </Link>

        <Link to="/login" className="hover:text-green-400 transition">
          Login
        </Link>
      </div>
    </nav>
  );
}

export default AuthNavbar;
