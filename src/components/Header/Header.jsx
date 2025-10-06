import React from "react";
import ThemeToggle from "../../ThemeToggle/ThemeToggle";
import { NavLink } from "react-router";

const Header = () => {
  return (
    <div className="w-10/12 mx-auto">
      <div className="navbar ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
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
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow space-y-6"
            >
              <NavLink to="/" className={({isActive})=> isActive ? 'text-[#23BE0A] font-semibold text-lg border border-[#23BE0A] rounded-lg px-5 py-3' : 'text-lg not-dark:text-[#131313]'}>
              Home
            </NavLink>

            <NavLink
              to="/listed-books"
              className={({isActive})=> isActive ? 'text-[#23BE0A] font-semibold text-lg border border-[#23BE0A] rounded-lg px-5 py-3' : 'text-lg not-dark:text-[#131313]'}
            >
              Listed Books
            </NavLink>
            <NavLink
              to="/pages-to-read"
              className={({isActive})=> isActive ? 'text-[#23BE0A] font-semibold text-lg border border-[#23BE0A] rounded-lg px-5 py-3' : 'text-lg not-dark:text-[#131313]'}
            >
              Pages to Read
            </NavLink>
            </ul>
          </div>
          <a className=" font-bold text-3xl">Book Vibe</a>
        </div>
        <div className="navbar-center hidden lg:flex ">
          <ul className="menu menu-horizontal items-center px-1 gap-7">
            <NavLink to="/" className={({isActive})=> isActive ? 'text-[#23BE0A] font-semibold text-lg border border-[#23BE0A] rounded-lg px-5 py-3' : 'text-lg not-dark:text-[#131313]'}>
              Home
            </NavLink>

            <NavLink
              to="/listed-books"
              className={({isActive})=> isActive ? 'text-[#23BE0A] font-semibold text-lg border border-[#23BE0A] rounded-lg px-5 py-3' : 'text-lg not-dark:text-[#131313]'}
            >
              Listed Books
            </NavLink>
            <NavLink
              to="/pages-to-read"
              className={({isActive})=> isActive ? 'text-[#23BE0A] font-semibold text-lg border border-[#23BE0A] rounded-lg px-5 py-3' : 'text-lg not-dark:text-[#131313]'}
            >
              Pages to Read
            </NavLink>
          </ul>
        </div>
        <div className="navbar-end gap-4">
          <a className="btn bg-[#23BE0A] rounded-lg font-semibold text-lg py-6 text-white">
            Sign In
          </a>
          <a className="btn bg-[#59C6D2] rounded-lg font-semibold text-lg py-6 text-white">
            Sign Up
          </a>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
};

export default Header;
