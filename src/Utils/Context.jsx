import React, { createContext, useEffect, useState } from "react";

export const UsersData = createContext();

const Context = ({ children }) => {
  const [userRegisterData, setUserRegisterData] = useState(() => {
    const registeredStore = localStorage.getItem("registeredData");
    return registeredStore ? JSON.parse(registeredStore) : [];
  });

  
  // console.log(`Registered Users`, userRegisterData);

  useEffect(() => {
    localStorage.setItem("registeredData", JSON.stringify(userRegisterData));
  }, [userRegisterData]);

 

  return (
    <div>
      <UsersData.Provider
        value={[userRegisterData, setUserRegisterData]}>
        {children}
      </UsersData.Provider>
    </div>
  );
};

export default Context;
