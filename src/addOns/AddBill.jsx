import React from 'react'

const AddBill = () => {
  return (
    
        <form className="w-[60%] flex flex-col gap-4">
  <h1 className="text-2xl font-semibold mb-2">Description of Goods</h1>

  <div className="flex flex-col gap-1">
    <label htmlFor="productName" className="font-semibold text-gray-700">Product Name</label>
    <input
      id="productName"
      name="productName"
      type="text"
      placeholder="e.g. Mobile, Refrigerator, LED TV, AC"
      className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <div className="flex flex-col gap-1">
    <label htmlFor="dateOfPurchase" className="font-semibold text-gray-700">Date of Purchase</label>
    <input
      id="dateOfPurchase"
      name="dateOfPurchase"
      type="date"
      className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <div className="flex flex-col gap-1">
    <label htmlFor="productQuantity" className="font-semibold text-gray-700">Quantity</label>
    <input
      id="productQuantity"
      name="productQuantity"
      type="number"
      placeholder="Enter quantity"
      className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      min="1"
    />
  </div>

  <div className="flex flex-col gap-1">
    <label htmlFor="productPrice" className="font-semibold text-gray-700">Price</label>
    <input
      id="productPrice"
      name="productPrice"
      type="number"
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
        <label htmlFor="warrantyStart" className="text-sm text-gray-600">Start</label>
        <input
          id="warrantyStart"
          name="warrantyStart"
          type="date"
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="flex-1 flex flex-col">
        <label htmlFor="warrantyEnd" className="text-sm text-gray-600">End</label>
        <input
          id="warrantyEnd"
          name="warrantyEnd"
          type="date"
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  </div>

  <div className="flex flex-col gap-1">
    <label htmlFor="billUpload" className="font-semibold text-gray-700">Upload Bill</label>
    <input
      id="billUpload"
      name="billUpload"
      type="file"
      className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <button
  type="submit"
  className="w-full bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 text-white font-semibold py-2 rounded-md transition-transform active:scale-95"
>
  Submit
</button>

</form>
  )
}

export default AddBill