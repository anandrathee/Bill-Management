import React, { useContext } from "react";
import Footer from "./Footer";
import Features from "./Features";
import { Link } from "react-router-dom";
import BillManagerLogo from "../addOns/BillManagerLogo";
import { UsersData } from "../Utils/Context";
import { LoginDataContext } from "../Utils/UserLoginContext";


const Home = () => {

      const [userRegisterData, setUserRegisterData] = useContext(UsersData);
    

       const [userLoginData, setUserLoginData,] = useContext(LoginDataContext);
    

  const featureClass = "bg-white border-t-4 border-[#3B82F6] text-[#1E3A8A] rounded-lg p-6 shadow-xl hover:shadow-lg hover:scale-105 transition-all duration-200";
  return (
    <>
      <main className="min-h-screen w-full flex flex-col items-center justify-center text-center px-4 sm:px-8 md:px-16 bg-[#60A5FA]">
        {/* Illustration or logo image */}
        <div className="logo ">
  <BillManagerLogo />
</div>

        {/* Subtitle/Tagline */}
        <p className="text-lg text-[#1E3A8A] mt-2 mb-2 font-medium drop-shadow-sm">
          Manage your bills with confidence and ease.
        </p>

        {/* Main Welcome Text */}
        <h1 className="mt-2 text-6xl font-extrabold text-[#1E3A8A] drop-shadow-lg">
          Welcome to Your Bill Manager!
        </h1>

        {/* Description */}
        <p className="mt-4 text-xl text-[#1E3A8A] max-w-xl drop-shadow-sm">
          Easily store and manage your bills in one place. Never lose your warranty documents again.
        </p>

        {/* Login and Signup Buttons */}
        <div className="mt-10 flex space-x-6">
          <Link
            className="px-8 py-3 bg-[#3B82F6] hover:bg-[#1E3A8A] text-white rounded-lg font-semibold transition"
            to="/dashboard"
          >
            ADD NEW BILL
          </Link>

          
            <Link
            className="px-8 py-3 bg-white text-[#1E3A8A] border-2 border-[#3B82F6] hover:bg-[#3B82F6] hover:text-white rounded-lg font-semibold transition"
            to="/dashboard"
          >
            VIEW BILLS
          </Link>
         
        </div>

        {/* Feature highlight cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl">
          <div className={featureClass}>
            <h3 className="text-2xl font-bold mb-2">Track Bills</h3>
            <p className="text-[#374151]">Keep all your bills organized and accessible anytime.</p>
          </div>
          <div className={featureClass}>
            <h3 className="text-2xl font-bold mb-2">Reminders</h3>
            <p className="text-[#374151]">Get notified before your warranties expire.</p>
          </div>
          <div className={featureClass}>
            <h3 className="text-2xl font-bold mb-2">Reports</h3>
            <p className="text-[#374151]">View summaries and make better budgeting decisions.</p>
          </div>
        </div>
      </main>

      <Features />
      <Footer />
    </>
  );
};

export default Home;
