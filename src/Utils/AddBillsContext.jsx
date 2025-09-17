import React, { createContext, useEffect, useState } from "react";

export const AddBillContext = createContext();

const AddBillsContext = ({ children }) => {
  const [AddBillStore, setAddBillStore] = useState(() => {
    const savedBill = localStorage.getItem("bills");
    return savedBill ? JSON.parse(savedBill) : [];
  });

  console.log(`Add Bill Store`, AddBillStore);

  useEffect(() => {
    localStorage.setItem('bills', JSON.stringify(AddBillStore));
  }, [AddBillStore]);

  return (
    <AddBillContext.Provider value={[AddBillStore, setAddBillStore]}>
      {children}
    </AddBillContext.Provider>
  );
};

export default AddBillsContext;
