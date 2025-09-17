import React from "react";

const billsData = [
  {
    id: 1,
    productName: "Mobile Phone",
    purchaseDate: "2023-01-15",
    warrantyEnd: "2024-01-15",
    price: 15000,
    inWarranty: true,
    billUrl: "/files/bill1.pdf",
  },
  {
    id: 2,
    productName: "LED TV",
    purchaseDate: "2021-06-10",
    warrantyEnd: "2023-06-10",
    price: 45000,
    inWarranty: false,
    billUrl: "/files/bill2.pdf",
  },
  // Add more bills here...
];

const ViewBills = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6 text-[#1E3A8A]">View Bills</h1>

      {/* Search/Filter Bar */}
      <div className="mb-6 flex">
        <input
          type="text"
          placeholder="Search by product name"
          className="flex-grow border border-gray-300 rounded-l-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="bg-[#3B82F6] text-white px-4 rounded-r-md hover:bg-[#1E3A8A] transition">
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
            {billsData.map((bill, index) => (
              <tr
                key={bill.id}
                className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                <td className="py-3 px-6">{bill.productName}</td>
                <td className="py-3 px-6">{bill.purchaseDate}</td>
                <td className="py-3 px-6">{bill.warrantyEnd}</td>
                <td className="py-3 px-6">₹{bill.price}</td>
                <td className="py-3 px-6">
                  <span
                    className={`px-2 py-1 rounded text-sm font-semibold ${
                      bill.inWarranty
                        ? "bg-blue-100 text-blue-700"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {bill.inWarranty ? "In Warranty" : "Expired"}
                  </span>
                </td>
                <td className="py-3 px-6">
                  <a
                    href={bill.billUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3B82F6] hover:underline"
                  >
                    View / Download
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default ViewBills;
