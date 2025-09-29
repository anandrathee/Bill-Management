import React, { useContext, useState } from "react";
import { AddBillContext } from "../Utils/AddBillsContext";

const AddBill = () => {
  const [AddBillStore, setAddBillStore] = useContext(AddBillContext);

  const [addBillData, setAddBillData] = useState({
    productName: "",
    dateOfPurchase: "",
    productQuantity: "",
    productPrice: "",
    warrantyStart: "",
    warrantyEnd: "",
    billUpload: null, // base64 string
  });

  const onchangeHandler = (e) => {
  
  const { name, files } = e.target;
  if (name === "billUpload" && files && files.length > 0) {
    const file = files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setAddBillData((prev) => ({
        ...prev,
        billUpload: reader.result, // data:MIME;base64,... string
        billFileName: file.name,   // original file name for download
      }));
    };
    reader.readAsDataURL(file); // This generates base64 with correct MIME
  } else {
    const { value, name } = e.target;
    setAddBillData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
};


  const onsubmitHandler = (e) => {

        e.preventDefault();
      // Simple validation example: Ensure productName and purchase date present
  if (!addBillData.productName || !addBillData.dateOfPurchase) {
    alert("Please fill product name and purchase date before submitting");
    return;
  }

  setAddBillStore([...AddBillStore, addBillData]);

   
    setAddBillData({
      productName: "",
      dateOfPurchase: "",
      productQuantity: "",
      productPrice: "",
      warrantyStart: "",
      warrantyEnd: "",
      billUpload: null,
    });
  };

  return (
    <form onSubmit={onsubmitHandler} className="w-[60%] flex flex-col gap-4">
      <h1 className="text-2xl font-semibold mb-2">Description of Goods</h1>

      <div className="flex flex-col gap-1">
        <label htmlFor="productName" className="font-semibold text-gray-700">
          Product Name
        </label>
        <input
          onChange={onchangeHandler}
          id="productName"
          name="productName"
          type="text"
          value={addBillData.productName}
          placeholder="e.g. Mobile, Refrigerator, LED TV, AC"
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="dateOfPurchase"
          className="font-semibold text-gray-700"
        >
          Date of Purchase
        </label>
        <input
          onChange={onchangeHandler}
          id="dateOfPurchase"
          name="dateOfPurchase"
          type="date"
          value={addBillData.dateOfPurchase}
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="productQuantity"
          className="font-semibold text-gray-700"
        >
          Quantity
        </label>
        <input
          onChange={onchangeHandler}
          id="productQuantity"
          name="productQuantity"
          type="number"
          value={addBillData.productQuantity}
          placeholder="Enter quantity"
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          min="1"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="productPrice" className="font-semibold text-gray-700">
          Price
        </label>
        <input
          onChange={onchangeHandler}
          id="productPrice"
          name="productPrice"
          type="number"
          value={addBillData.productPrice}
          placeholder="Enter price"
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          min="0"
          step="0.01"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-semibold text-gray-700">Warranty Period</label>
        <div className="flex gap-4 items-center">
          <div className="flex-1 flex flex-col">
            <label
              htmlFor="warrantyStart"
              className="text-sm text-gray-600"
            >
              Start
            </label>
            <input
              onChange={onchangeHandler}
              id="warrantyStart"
              name="warrantyStart"
              type="date"
              value={addBillData.warrantyStart}
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex-1 flex flex-col">
            <label htmlFor="warrantyEnd" className="text-sm text-gray-600">
              End
            </label>
            <input
              onChange={onchangeHandler}
              id="warrantyEnd"
              name="warrantyEnd"
              type="date"
              value={addBillData.warrantyEnd}
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="billUpload" className="font-semibold text-gray-700">
          Upload Bill
        </label>
        <input
          onChange={onchangeHandler}
          id="billUpload"
          name="billUpload"
          type="file"
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="buttons flex gap-4">
      <button
        type="submit"
        className="w-full bg-green-500 hover:bg-green-700  text-white font-semibold py-2 rounded-md transition-transform active:scale-95"
      >
        Submit
      </button>
      <button
        onClick={()=> setAddBillData({
          productName: "",
          dateOfPurchase: "",
          productQuantity: "",
          productPrice: "",
          warrantyStart: "",
          warrantyEnd: "",
          billUpload: null,
        }) }
        className="w-full bg-red-500 hover:bg-red-700  text-white font-semibold py-2 rounded-md transition-transform active:scale-95"
      >
        Reset
      </button>
      </div>
    </form>
  );
};

export default AddBill;
