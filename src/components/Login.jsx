import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UsersData } from "../Utils/Context";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { LoginDataContext } from "../Utils/UserLoginContext";


const Login = () => {
  const [userRegisterData, setUserRegisterData] = useContext(UsersData);

  const [userLoginData, setUserLoginData] = useContext(LoginDataContext);



  const navigate = useNavigate();

  const [userLogin, setUserLogin] = useState({
    email: "",
    password: "",
  });

  // Show Password checkbox state
  const [showPass, setShowPass] = useState(false);

  const showPassHandler = () => {
    setShowPass((prev) => !prev);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(userLogin.password)) {
      toast.error(
        "Password must be minimum 8 characters and include uppercase, lowercase, number, and special character"
      );
      return;
    }

    if (userLogin.email === "" || userLogin.password === "") {
      toast.error("Input fields must be filled");
      return;
    }

    const matchedUser = userRegisterData.find(
      (validUser) =>
        validUser.email === userLogin.email &&
        validUser.password === userLogin.password
    );

    if (matchedUser) {
      setUserLoginData(matchedUser);
      toast.success("Logged in Successfully");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } else {
      toast.error("Invalid username or password ❌");
    }
  };

  return (
    <div className="loginPage w-full h-screen flex items-center justify-center gap-3">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-start justify-center w-80 gap-2 shadow shadow-[#60A5FA] p-5 rounded"
      >
        <div className="login-text w-full text-center mb-8">
          <h1 className="text-3xl font-semibold">Log-In</h1>
        </div>

        <label
          className="font-semibold cursor-pointer select-none"
          htmlFor="email"
        >
          Enter Email id
        </label>
        <input
          onChange={(e) =>
            setUserLogin((prev) => ({
              ...prev,
              [e.target.name]: e.target.value,
            }))
          }
          className="w-full border p-2 rounded outline-[#60A5FA]"
          name="email"
          value={userLogin.email}
          type="text"
          id="email"
          placeholder="axxxx@email.com"
          required
        />

        <label
          className="font-semibold cursor-pointer select-none"
          htmlFor="password"
        >
          Enter Password
        </label>
        <input
          onChange={(e) =>
            setUserLogin((prev) => ({
              ...prev,
              [e.target.name]: e.target.value,
            }))
          }
          className="w-full border p-2 rounded outline-[#60A5FA]"
          name="password"
          value={userLogin.password}
          type={showPass ? "text" : "password"}
          id="password"
          placeholder="**********"
          required
        />

        <div className="shoPass flex w-full items-center justify-end gap-1">
          <input onClick={showPassHandler} id="check" type="checkbox" />
          <label
            className="text-xs font-semibold cursor-pointer select-none"
            htmlFor="check"
          >
            Show Password ?
          </label>
        </div>

        <button className="bg-[#60A5FA] hover:bg-[#1E3A8A] transition-all w-full h-10 rounded text-white font-semibold mt-2">
          Log In
        </button>

        <div className="signUpLink flex items-center justify-center gap-1 w-full mt-2 font-semibold">
          <p className="text-sm">Don't have an account ?</p>
          <Link
            to="/signup"
            className="text-blue-600 font-semibold text-sm underline"
          >
            Sign up
          </Link>
        </div>
      </form>

      <ToastContainer />
    </div>
  );
};

export default Login;
