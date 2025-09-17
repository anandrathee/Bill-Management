import React, { createContext, useEffect, useState } from "react";

export const LoginDataContext = createContext();

const UserLoginContext = ({ children }) => {
  

  const [userLoginData, setUserLoginData] = useState(() => {
    const loginStore = localStorage.getItem("loginedData");
    return loginStore ? JSON.parse(loginStore) : null;
  });



  console.log(`Logined User`, userLoginData);
  

 
  useEffect(() => {
    localStorage.setItem("loginedData", JSON.stringify(userLoginData));
  }, [userLoginData]);


  return (
    <div>
      <LoginDataContext.Provider
        value={[userLoginData, setUserLoginData]}
      >
        {children}
      </LoginDataContext.Provider>
    </div>
  );
};

export default UserLoginContext;
