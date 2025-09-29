import React, { useContext, useEffect, useState } from "react";
import { UsersData } from "../Utils/Context";
import usePreventBackAndForward from "../addOns/usePreventBackAndForward";
import { toast, ToastContainer } from "react-toastify";
import BillManagerLogo from "../addOns/BillManagerLogo";
// import { TbRuler2Off } from "react-icons/tb";
import ViewBills from "../addOns/ViewBills";
import AddBill from "../addOns/AddBill";
import { LoginDataContext } from "../Utils/UserLoginContext";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import UpdateUserDetails from "../addOns/UpdateUserDetails";

const Dashboard = () => {
  const [userRegisterData, setUserRegisterData] = useContext(UsersData);

  const [userLoginData, setUserLoginData] = useContext(LoginDataContext);

  usePreventBackAndForward();

  const [isAddBill, setIsAddBill] = useState(false);

  const [updateUser, setUpdateUser] = useState(false);

  console.log(updateUser);

  const logoutNotify = () => toast("Logged out Successfully");

  const handleBtn = () => {
    setTimeout(() => {
      setUserLoginData(null);
    }, 1500);

    logoutNotify();
  };

  let currentDate = new Date();
  let currentHour = currentDate.getHours();

  return (
    <div className="dashboardPage flex flex-col w-full items-center justify-between py-8 gap-10">
      {userLoginData ? (
        <>
          <div className="top flex w-[70%] items-center gap-4 justify-between">
            <p className="font-semibold text-lg">
              {currentHour >= 0 && currentHour < 12
                ? "Good Morning,"
                : currentHour >= 12 && currentHour < 17
                ? "Good Afternoon,"
                : "Good Evening,"}{" "}
              <br />
              {/* Logined User Profile Section */}
              <span className="userProfile flex items-center justify-center gap-2">
                <span
                  onMouseEnter={() => setUpdateUser(true)}
                 
                  className={`displayUserName text-2xl flex items-center gap-2 font-bold`}
                >
                  {userLoginData.name}
                  <MdOutlineKeyboardArrowDown
                    className={` ${
                      updateUser ? "rotate-180" : "rotate-0"
                    }  transition-all duration-300`}
                  />
                </span>
                {/* <span className="updateUesrDetails text-xl ">
            <Link to="/updateDetails" className="text-blue-500 underline ml-2">Update Profile</Link>
             

            </span> */}
              </span>
              {/* Logined User Profile Section end */}
            </p>
            <BillManagerLogo />
            <button
              onClick={handleBtn}
              className="bg-red-500 shadow-xs hover:scale-110 transition-all shadow-red-600 text-white px-3 py-2 text-sm font-semibold rounded"
            >
              Log out
            </button>
          </div>
            
            {/* User Update Options */}
            <span onMouseLeave={() => setUpdateUser(false)} className={`updateUserProfile absolute top-[17%] left-[15%] ${updateUser ? "bg-white shadow-blue-500 shadow-lg" : ""}  text-left flex items-center justify-center  rounded `}>
          {updateUser ? (
            <UpdateUserDetails />
          ) : (
            ""
          )}
          </span>

          {/* User Update Options end */}

          <div className="bottom flex items-center justify-between border-t-8 border-[#1E3A8A] h-full w-[70%] rounded-xl shadow-sm shadow-[#60A5FA]">
            <div className="left w-60 h-full border p-2 flex flex-col gap-4">
              <button
                onClick={() => setIsAddBill(false)}
                className="w-full bg-green-600 text-white py-4   font-semibold rounded cursor-pointer active:scale-95 transition-all"
              >
                ADD BILL
              </button>
              <button
                onClick={() => setIsAddBill(true)}
                className="w-full bg-[#60A5FA] text-white py-4  font-semibold rounded cursor-pointer active:scale-95 transition-all"
              >
                VIEW BILLS
              </button>
            </div>
            <div className="right flex items-center justify-center w-full h-full flex-col">
              {isAddBill === false ? (
                <>
                  <AddBill />
                </>
              ) : (
                <>
                  <ViewBills />
                </>
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          <p>Redirecting....</p>
        </>
      )}

      <ToastContainer />
    </div>
  );
};

export default Dashboard;
