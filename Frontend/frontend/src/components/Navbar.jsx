import { Link } from "react-router-dom";

function NavBar() {
  return (
    <div className="px-4 py-3 shadow-sm bg-red-800 text-white">
      <div className="flex items-center justify-between ">
        <h2 className="text-xl  ">Blood Donor Management System</h2>

        <div className="flex items-center gap-6 ">
          <Link to="/" className=" hover:text-red-600">
            Home
          </Link>
          <a href="about" className=" hover:text-red-600">
            About
          </a>
          <a href="contact" className="d hover:text-red-600">
            Contact
          </a>

          <Link
            to="/login"
            className="rounded-lg px-5 py-2  hover:text-red-600"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-gray-100 hover:text-black"
          >
            Signup
          </Link>
        </div>
      </div>
    </div>
  );
}
export default NavBar;
