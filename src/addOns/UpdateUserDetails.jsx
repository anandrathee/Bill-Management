import React, { useState } from "react";

const UpdateUserDetails = () => {
  const [updateName, setUpdateName] = useState(false);
  const [upConteact, setUpContact] = useState(false);
  const [updatePassword, setUdatePassword] = useState(false);
  const [deleteAccount, setDeleteAccount] = useState(false);
  return (
    <span className=" flex flex-col items-start justify-center  gap-2 font-semibold w-48 h-auto p-4 ">
      <h1
        onClick={() => setUpdateName(true)}
        className="hover:text-blue-600 transition-all duration-200 hover:scale-105"
      >
        Update Name
      </h1>
      {updateName ? (
        <input
          onMouseLeave={() => setUpdateName(false)}
          className="w-42 pl-2 placeholder:text-sm"
          type="text"
          placeholder="Update Name"
        />
      ) : (
        ""
      )}
      <h1
        onClick={() => setUpContact(true)}
        className="hover:text-blue-600 transition-all duration-200 hover:scale-105"
      >
        Update Contact
      </h1>
      {upConteact ? (
        <input
          onMouseLeave={() => setUpContact(false)}
          className="w-42 pl-2 placeholder:text-sm"
          type="text"
          placeholder="Update Name"
        />
      ) : (
        ""
      )}
      <h1
       onClick={() => setUdatePassword(true)}
        className="hover:text-blue-600 transition-all duration-200 hover:scale-105"
      >
        Change Password
      </h1>
      {updatePassword ? (
        <input
         onMouseLeave={() => setUdatePassword(false)}
          className="w-42 pl-2 placeholder:text-sm"
          type="text"
          placeholder="Update Name"
        />
      ) : (
        ""
      )}
      <h1
        onClick={()=> setDeleteAccount}
        className="text-red-500 hover:text-red-600 transition-all duration-200 hover:scale-105"
      >
        Delete Account
      </h1>
      {deleteAccount ? (
        <input
         onMouseLeave={() => setDeleteAccount(false)}
          className="w-42 pl-2 placeholder:text-sm"
          type="text"
          placeholder="Update Name"
        />
      ) : (
        ""
      )}
    </span>
  );
};

export default UpdateUserDetails;
