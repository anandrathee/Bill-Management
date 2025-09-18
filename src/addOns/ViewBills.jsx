import React, { useContext, useState } from "react";
import { AddBillContext } from "../Utils/AddBillsContext";

const ViewBills = () => {
  const [AddBillStore] = useContext(AddBillContext);
  const [searchTerm, setSearchTerm] = useState("");

  // Function to parse date string in either ISO or DD/MM/YYYY format
  const parseDate = (dateStr) => {
    if (!dateStr) return null;
    // Check if date format is 'DD/MM/YYYY'
    if (dateStr.includes("/")) {
      const [day, month, year] = dateStr.split("/");
      return new Date(`${year}-${month}-${day}`);
    }
    // Else treat as ISO format "YYYY-MM-DD" etc.
    return new Date(dateStr);
  };

  // Check warranty status comparing date objects
  const isInWarranty = (warrantyEndDate) => {
    const today = new Date();
    const endDate = parseDate(warrantyEndDate);
    if (!endDate) return false;
    return endDate >= today;
  };

  // Filter bills by product name search
  const filteredBills = AddBillStore.filter((bill) =>
    bill.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6 text-[#1E3A8A]">View Bills</h1>

      {/* Search Bar */}
      <div className="mb-6 flex">
        <input
          type="text"
          placeholder="Search by product name"
          className="flex-grow border border-gray-300 rounded-l-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          className="bg-[#3B82F6] text-white px-4 rounded-r-md hover:bg-[#1E3A8A] transition"
          type="button"
          onClick={() => {}}
        >
          Search
        </button>
      </div>

      {/* Bills Table */}
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead className="bg-[#3B82F6] text-white text-left">
            <tr>
              <th className="py-3 px-6">Product Name</th>
              <th className="py-3 px-6">Purchase Date</th>
              <th className="py-3 px-6">Warranty End</th>
              <th className="py-3 px-6">Price (₹)</th>
              <th className="py-3 px-6">Status</th>
              <th className="py-3 px-6">Bill</th>
            </tr>
          </thead>
          <tbody>
            {filteredBills.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center p-4">
                  No bills found.
                </td>
              </tr>
            ) : (
              filteredBills.map((bill, index) => (
                <tr
                  key={index}
                  className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                >
                  <td className="py-3 px-6">{bill.productName}</td>
                  <td className="py-3 px-6">
                    {bill.dateOfPurchase || bill.purchaseDate}
                  </td>
                  <td className="py-3 px-6">{bill.warrantyEnd}</td>
                  <td className="py-3 px-6">
                    ₹{bill.productPrice || bill.price}
                  </td>
                  <td className="py-3 px-6">
                    <span
                      className={`px-2 py-1 rounded text-sm font-semibold ${
                        isInWarranty(bill.warrantyEnd)
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {isInWarranty(bill.warrantyEnd)
                        ? "In Warranty"
                        : "Expired"}
                    </span>
                  </td>
                  <td className="py-3 px-6">
                    {bill.billUpload ? (
                      <a
                        href={bill.billUpload}
                        download={bill.billFileName || "download"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#3B82F6] hover:underline"
                      >
                        View / Download
                      </a>
                    ) : (
                      "No Bill"
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewBills;
