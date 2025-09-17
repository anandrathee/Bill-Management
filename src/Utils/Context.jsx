import React, { createContext, useEffect, useState } from "react";

export const UsersData = createContext();

const Context = ({ children }) => {
  const [userRegisterData, setUserRegisterData] = useState(() => {
    const registeredStore = localStorage.getItem("registeredData");
    return registeredStore ? JSON.parse(registeredStore) : [];
  });

  // const [userLoginData, setUserLoginData] = useState(() => {
  //   const loginStore = localStorage.getItem("loginedData");
  //   return loginStore ? JSON.parse(loginStore) : null;
  // });

  // const [addBill, setAddBill] = useState(()=>{
  //   const addBillStore = localStorage.getItem("addBillData");
  //   return addBillStore ? JSON.parse(addBillStore) : [];
  // })

  // console.log(`Logined User`, userLoginData);
  console.log(`Registered Users`, userRegisterData);

  useEffect(() => {
    localStorage.setItem("registeredData", JSON.stringify(userRegisterData));
  }, [userRegisterData]);

  // useEffect(() => {
  //   localStorage.setItem("loginedData", JSON.stringify(userLoginData));
  // }, [userLoginData]);

  // useEffect(()=>{
  //   localStorage.setItem("addBillData", JSON.stringify(addBill));
  // }, )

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
