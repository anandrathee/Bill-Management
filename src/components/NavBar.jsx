import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
// import BillManagerLogo from "../addOns/BillManagerLogo";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { UsersData } from "../Utils/Context";
import { LoginDataContext } from "../Utils/UserLoginContext";





const NavBar = () => {
   const [userRegisterData, setUserRegisterData] = useContext(UsersData);
 
    const [userLoginData, setUserLoginData] = useContext(LoginDataContext);

  const [viewTrue, setViewTrue] = useState(true);

  const handleViewButton = () => {
    setViewTrue(!viewTrue);
  };

  
  const socialClass = "hover:scale-125 transition-all cursor-pointer"


    const navItems = ["home", "about", "dashboard"];

  if (!userLoginData || userLoginData.length === 0) {
    navItems.push("login", "signup");
  } else {
    navItems.push();
  }
  

  return (
    <nav
      className={`flex items-center justify-between h-16 px-6 md:px-12 lg:px-24 transition-colors duration-300 shadow-md ${
        viewTrue ? "bg-[#1E3A8A] text-white" : "bg-[#60A5FA] text-[#1E3A8A]"
      }`}
    >
      <div className="logo text-4xl font-extrabold text-[#60A5FA] select-none">
        <Link to="/" className="hover:text-[#A0C4FF] transition">
          <h1>BillManager</h1>
        </Link>
      </div>

      <div className="navMenu uppercase flex items-center justify-center gap-8 text-sm font-semibold tracking-wide">
        {navItems.map((elem, index) => (
          <Link to={elem === "home" ? "/" : `/${elem}`} key={index}>
            {elem}
          </Link>
        ))}
      </div>

      <div className="socialMedia flex items-center justify-center gap-2 text-xl">
          <FaXTwitter className={socialClass} />
          <FaInstagram className={socialClass} />
          <FaFacebook className={socialClass} />



      </div>
   
      
    </nav>
  );
};

export default NavBar;
