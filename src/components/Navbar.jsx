import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { Link, useNavigate } from "react-router-dom";   // 👈 import useNavigate
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { isSignedIn, user } = useUser();
  const navigate = useNavigate();
  const { setShowRecruiterLogin } = useContext(AppContext);

  return (
    <div className="shadow py-4">
      <div className="container px-4 2xl:px-20 mx-auto flex justify-between items-center">
        
        {/* 👇 Make logo clickable */}
        <img
          src={assets.navlogoo}
          alt="logo"
          className="cursor-pointer"
          onClick={() => navigate("/")}
        />

        {isSignedIn ? (
          <div className="flex items-center gap-4">
            {/* Applied Jobs */}
            <Link to={"/application"} className="hover:underline">Applied Jobs</Link>
            <p>|</p>

            {/* 👇 New Dashboard button */}
            <Link
              to={"/dashboard"}
              className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700"
            >
              Dashboard
            </Link>
            <p>|</p>
            <p className="max-sm:hidden">
              Hi, {user.firstName} {user.lastName}
            </p>
            <UserButton />
          </div>
        ) : (
          <div className="flex gap-4 max-sm:text-xs">
            <button
              onClick={() => setShowRecruiterLogin(true)}
              className="text-gray-600"
            >
              Recruiter Login
            </button>
            <button
              onClick={() => openSignIn({ mode: "modal" })}
              className="bg-blue-600 text-white px-6 sm:px-9 py-2 rounded-full"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
