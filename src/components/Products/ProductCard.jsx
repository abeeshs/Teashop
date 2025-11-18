import React from "react";

export default function ProductCard({ product }) {
   return (
      <div className="bg-white border border-green-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
         <h3 className="text-lg font-semibold text-green-700">
            {product.name}
         </h3>
         <p className="text-gray-700 mt-2">Price: ₹{product.price}</p>
         <p className="text-gray-700">Quantity: {product.quantity}</p>
      </div>
   );
}
