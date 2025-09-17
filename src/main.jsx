import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import Context from "./Utils/Context.jsx";
import UserLoginContext from "./Utils/UserLoginContext.jsx";
import AddBillsContext from "./Utils/AddBillsContext.jsx";


createRoot(document.getElementById("root")).render(
  <AddBillsContext>
    <UserLoginContext> 
  <Context>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Context>
   </UserLoginContext>
   </AddBillsContext>
);
