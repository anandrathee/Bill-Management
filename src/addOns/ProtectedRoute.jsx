import React, { useContext } from 'react'
import { Navigate } from "react-router-dom";

import { LoginDataContext } from '../Utils/UserLoginContext';

const ProtectedRoute = ({ children }) => {

  const [userLoginData, setUserLoginData] = useContext(LoginDataContext);

  if (!userLoginData) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;