import React, { useContext, useState } from "react";
import { UsersData } from "../Utils/Context";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const [userRegisterData, setUserRegisterData] = useContext(UsersData);


  const [userRegister, setUserRegister] = useState({
    name: "",
    email: "",
    number: "",
    password: "",
    confirmPassword: "",
  });

  const [numLength, setNumLength] = useState();
  const [passMatch, setPassMatch] = useState();
  const [passValid, setPassValid] = useState(true);

  const navigate = useNavigate();

  const signUpNotify = () => toast.success("Account Created Successfully");
  const numberNotify = () => toast.error("Enter a valid contact number");
  const passwordNotify = () => toast.error("Passwords must be same");
  const passwordInvalidNotify = () =>
    toast.error(
      "Password must be minimum 8 characters and include uppercase, lowercase, number, and special character"
    );
  const userExistdNotify = () => toast.error("User already exists, please login");

  const handleChange = (e) => {
    setUserRegister((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Password regex validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(userRegister.password)) {
      setPassValid(false);
      passwordInvalidNotify();
      return;
    } else {
      setPassValid(true);
    }

    // Password match validation
    if (userRegister.password !== userRegister.confirmPassword) {
      setPassMatch(false);
      passwordNotify();
      return;
    } else {
      setPassMatch(true);
    }

    // Contact number length validation
    if (userRegister.number.length < 10) {
      numberNotify();
      setNumLength(false);
      return;
    } else {
      setNumLength(true);
    }

    // Check if user already exists (case insensitive)
    if (
      (userRegisterData || []).some(
        (user) => user.email.toLowerCase() === userRegister.email.toLowerCase()
      )
    ) {
      userExistdNotify();

      // Clear form after submission
      setUserRegister({
        name: "",
        email: "",
        number: "",
        password: "",
        confirmPassword: "",
      });
      return;
    }

    // Create new user object with id
    const newUser = { id: Date.now(), ...userRegister };

    // Add new user to allUsers array
    setUserRegisterData((prev) => [...prev, newUser]);
    signUpNotify();

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  const [showPass, setShowPass] = useState(false);

  const toggleShowPass = () => {
    setShowPass((prev) => !prev);
  };

  const inputClass = "w-full border p-2 rounded outline-[#60A5FA]";

  return (
    <div className="loginPage w-full h-screen flex items-center justify-center gap-3">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-start justify-center w-96 gap-2 shadow shadow-[#60A5FA] p-5 rounded"
      >
        <div className="login-text w-full text-center">
          <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
            Sign Up
          </h1>
        </div>

        {/* Inputs with onChange */}
        <label
          className="font-semibold cursor-pointer select-none"
          htmlFor="fullName"
        >
          Enter Full Name
        </label>
        <input
          id="fullName"
          type="text"
          name="name"
          value={userRegister.name}
          onChange={handleChange}
          required
          className={inputClass}
          placeholder="Enter your full name"
        />

        <label
          className="font-semibold cursor-pointer select-none"
          htmlFor="email"
        >
          Enter Email Id
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={userRegister.email}
          onChange={handleChange}
          required
          className={inputClass}
          placeholder="you@example.com"
        />

        <label
          className="font-semibold cursor-pointer select-none"
          htmlFor="contact"
        >
          Enter Contact Number
        </label>
        <input
          id="contact"
          type="number"
          name="number"
          value={userRegister.number}
          onChange={handleChange}
          required
          className={`w-full border p-2 rounded outline-[#60A5FA] ${
            numLength === false
              ? "border-red-500 text-red-500"
              : "border-black text-gray-800"
          }`}
          minLength={10}
          placeholder="Phone Number"
        />

        <label
          className="font-semibold cursor-pointer select-none"
          htmlFor="password"
        >
          Enter Password
        </label>
        <input
          id="password"
          type={showPass ? "text" : "password"}
          name="password"
          value={userRegister.password}
          onChange={handleChange}
          required
          minLength={8}
          className={`w-full border p-2 rounded outline-[#60A5FA] ${
            passMatch === false || passValid === false
              ? "border-red-500 text-red-500"
              : "border-black text-gray-800"
          }`}
          placeholder="Password"
        />

        <div className="checkshow w-full flex items-center justify-end gap-1 text-sm">
          <input onChange={toggleShowPass} type="checkbox" id="check" />
          <label htmlFor="check">Show Password</label>
        </div>

        <label
          className="font-semibold cursor-pointer select-none"
          htmlFor="confirm"
        >
          Confirm Password
        </label>
        <input
          id="confirm"
          type="password"
          name="confirmPassword"
          value={userRegister.confirmPassword}
          onChange={handleChange}
          required
          minLength={8}
          className={`w-full border p-2 rounded outline-[#60A5FA] ${
            passMatch === false || passValid === false
              ? "border-red-500 text-red-500"
              : "border-black text-gray-800"
          }`}
          placeholder="Confirm Password"
        />

        <button className="bg-[#60A5FA] hover:bg-[#1E3A8A] transition-all w-full h-10 rounded text-white font-semibold mt-2">
          Create Account
        </button>

        <div className="alreadyLogin flex w-full items-center justify-center gap-2 font-semibold mt-3">
          <p className="text-sm">Already have an account ?</p>
          <Link className="text-sm text-blue-600" to="/login">
            Login
          </Link>
          <p className="text-sm">here.</p>
        </div>
      </form>

      <ToastContainer />
    </div>
  );
};

export default Signup;
