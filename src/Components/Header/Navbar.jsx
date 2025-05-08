import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import appImg from "../../assets/appstore.png";
import { AuthContext } from "../../Provider/Authprovider";
import toast from "react-hot-toast";
import { CgProfile } from "react-icons/cg";

const Navbar = () => {
  const { user, userLogOut } = useContext(AuthContext);
  console.log(user);

  const handleLogout = () => {
    userLogOut()
      .then(() => {
        toast.success("User Logged Out Successful");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const links = (
    <>
      <li>
        <NavLink to="/">Apps</NavLink>
      </li>
      <li>
        <NavLink to="/games">Games</NavLink>
      </li>

      {user && (
        <li>
          <NavLink to="/profile">My Profile</NavLink>
        </li>
      )}
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm md:px-5">
      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost px-0 lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm  dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost px-1 hover:bg-white border-none md:text-2xl font-bold ">
          <img className="w-5 md:w-10" src={appImg} alt="" />
          AppStore
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-2 text-xl font-medium">{links}</ul>
      </div>
      <div className="navbar-end flex items-center gap-5">
        {user && (
          <img
            className="w-10 h-10 rounded-full hidden md:block"
            src={`${user?.photoURL && user.photoURL}`}
            alt=""
          />
        )}
        <p className="hidden md:block font-bold">{user && user?.email}</p>
        {user ? (
          <button onClick={handleLogout} className="btn">
            Logout
          </button>
        ) : (
          <Link to="/login" className="btn">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
