import React from "react";

export default function OrdersList({ orders = [] }) {
   const handlePrint = (invoiceId) => {
      console.log("Print Invoice:", invoiceId);

      // Example:
      // window.open(`/api/invoice/${invoiceId}`, "_blank");
   };

   return (
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-md border border-green-200">
         <h2 className="text-2xl font-bold text-green-700 mb-6">Orders</h2>

         <table className="w-full border-collapse">
            <thead>
               <tr className="bg-green-100 text-left">
                  <th className="p-3 border border-green-300">Order ID</th>
                  <th className="p-3 border border-green-300">Customer</th>
                  <th className="p-3 border border-green-300">Items</th>
                  <th className="p-3 border border-green-300">Payment</th>
                  <th className="p-3 border border-green-300">Total</th>
                  <th className="p-3 border border-green-300">Date</th>
                  <th className="p-3 border border-green-300">Action</th>
               </tr>
            </thead>

            <tbody>
               {orders.map((order) => (
                  <tr
                     key={order._id}
                     className="border-b hover:bg-green-50 transition"
                  >
                     <td className="p-3 font-semibold text-green-700">
                        {order._id}
                     </td>
                     {/* Customer */}
                     <td className="p-3 font-semibold text-green-700">
                        {order.customerId?.companyName}
                     </td>

                     {/* Items */}
                     <td className="p-3">
                        <ul className="space-y-1">
                           {order.items.map((item) => (
                              <li key={item._id} className="text-gray-800">
                                 <span className="font-medium">
                                    {item.productId?.name}
                                 </span>
                                 {"  "} × {item.quantity}
                                 {"  "} — ₹{item.total}
                              </li>
                           ))}
                        </ul>
                     </td>

                     {/* Payment */}
                     <td className="p-3 capitalize">
                        <span
                           className={
                              order.paymentStatus === "paid"
                                 ? "text-green-600 font-semibold"
                                 : "text-red-600 font-semibold"
                           }
                        >
                           {order.paymentStatus}
                        </span>
                     </td>

                     {/* Total Amount */}
                     <td className="p-3 font-bold text-green-700">
                        ₹{order.totalAmount}
                     </td>
                     <td className="p-3 font-bold text-green-700">
                        <p>
                           Date: {new Date(order.createdAt).toLocaleString()}
                        </p>{" "}
                     </td>

                     {/* Invoice Button */}
                     <td className="p-3 text-right">
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                           Print Invoice
                        </button>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
   );
}
