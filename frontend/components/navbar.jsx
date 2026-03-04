import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md text-white p-4 z-50">
      <ul className="flex justify-center gap-8 font-semibold">
        <li>
          <Link to="/home" className="hover:text-green-400">Home</Link>
        </li>

        <li>
          <Link to="/profile" className="hover:text-green-400">Profile</Link>
        </li>

        <li>
          <button onClick={logout} className="hover:text-red-400">
            Logout
          </button>
        </li>
        <li>
          <Link to="/Admin" className="hover:text-green-400">Admin Panel</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
