import React, { useState } from "react";
import ProductCard from "./ProductCard";
import CustomerModal from "../customers/CustomerModel";
import OrderForm from "./OrderForm";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

export default function ProductList({ products }) {
   const [open, setOpen] = useState(false);

   const onClose = () => setOpen(false);
   const navigate = useNavigate();

   return (
      <div className="max-w-6xl mx-auto p-6">
         {/* Top bar */}
         <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-green-700">Products</h2>

            <div className="flex gap-3">
               <button
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  onClick={() => setOpen(true)}
               >
                  Create Customer
               </button>
               <button
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  onClick={() => navigate("/create-order")}
               >
                  Create Order
               </button>
               <button
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  onClick={() => navigate("/orders")}
               >
                  Orders List
               </button>
            </div>
         </div>

         {/* Product list */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.map((product) => (
               <ProductCard key={product.id} product={product} />
            ))}
         </div>
         <CustomerModal isOpen={open} onClose={onClose} />
      </div>
   );
}
