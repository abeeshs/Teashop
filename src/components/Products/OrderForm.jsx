// OrderForm.jsx
import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function OrderForm() {
   const [selectedCustomer, setSelectedCustomer] = useState("");
   const [search, setSearch] = useState("");
   const [selectedProducts, setSelectedProducts] = useState([]);

   const [paymentStatus, setPaymentStatus] = useState("");
   const navigate = useNavigate();

   const [customers, setCustomers] = useState([]);
   const [products, setProducts] = useState([]);

   const fetchCustomers = async () => {
      try {
         const res = await axios.get("http://localhost:5000/api/v1/customers/all");
         setCustomers(res.data.customers || []);
      } catch (error) {
         console.log(error);
         toast.error("Failed to load customers");
      }
   };

   // Fetch products
   const fetchProducts = async () => {
      try {
         const res = await axios.get("http://localhost:5000/api/v1/products");
         setProducts(res.data.products || []);
      } catch (error) {
         console.log(error);
         toast.error("Failed to load products");
      }
   };
   useEffect(() => {
      fetchCustomers();
      fetchProducts();
   }, []);

   // Fetch customers

   // Filter products based on search
   const filteredProducts = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
   );

   // Add product to order
   const handleSelectProduct = (product) => {
      const exists = selectedProducts.find((p) => p._id === product._id);
      if (exists) return;

      setSelectedProducts([
         ...selectedProducts,
         { ...product, quantity: 1, total: product.price },
      ]);
   };

   // Update qty
   const updateQuantity = (id, qty) => {
      setSelectedProducts((prev) =>
         prev.map((item) =>
            item._id === id
               ? {
                    ...item,
                    quantity: qty,
                    total: qty * item.price,
                 }
               : item
         )
      );
   };

   // Calculate total amount
   const totalAmount = selectedProducts.reduce((sum, p) => sum + p.total, 0);

   const handleRemove = (id) => {
      setSelectedProducts((prev) => prev.filter((item) => item._id !== id));
   };

   // Confirm Order
   const handleConfirm = async () => {
      // Validate customer
      if (!selectedCustomer) {
         alert("Please select a customer.");
         return;
      }

      // Validate payment status
      if (!paymentStatus) {
         alert("Please select payment status.");
         return;
      }

      // Validate selected items
      if (selectedProducts.length === 0) {
         alert("Please select at least one product.");
         return;
      }

      // Prepare payload for API
      const payload = {
         customerId: selectedCustomer,
         paymentStatus: paymentStatus,
         items: selectedProducts.map((p) => ({
            productId: p._id,
            quantity: p.quantity,
            price: p.price,
         })),
      };

      console.log("ORDER PAYLOAD:", payload);

      try {
         const response = await axios.post(
            "http://localhost:5000/api/v1/sales",
            payload
         );

         if (response.data.status === "success") {
            toast.success("Order created successfully!");
            navigate("/orders");
         } else {
            toast.error("Something went wrong. Please try again!");
         }
      } catch (err) {
         console.log(err);
         toast.error("Failed to create order. Try again!");
      }

      // Call API (if needed)
      // axios.post("/api/orders", payload)
      //   .then(res => console.log(res))
      //   .catch(err => console.error(err));
   };

   return (
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-md border border-green-200">
         <h2 className="text-2xl font-bold text-green-700 mb-4">
            Create Order
         </h2>

         {/* Customer Selection */}
         <div className="mb-6">
            <label className="block font-medium text-gray-800 mb-1">
               Select Customer
            </label>
            <select
               className="w-full border border-green-300 rounded-lg px-3 py-2"
               value={selectedCustomer}
               onChange={(e) => setSelectedCustomer(e.target.value)}
            >
               <option value="">-- Select Customer --</option>
               {customers.map((c) => (
                  <option key={c._id} value={c._id}>
                     {c.companyName}
                  </option>
               ))}
            </select>
         </div>

         {/* Product Search */}
         <div className="mb-4">
            <label className="block font-medium text-gray-800 mb-1">
               Search Product
            </label>
            <input
               type="text"
               className="w-full border border-green-300 rounded-lg px-3 py-2"
               placeholder="Search Tea / Snacks"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
            />
         </div>

         {/* Products List */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {filteredProducts.map((product) => (
               <div
                  key={product._id}
                  onClick={() => handleSelectProduct(product)}
                  className="p-4 bg-green-50 border border-green-300 rounded-xl cursor-pointer hover:bg-green-100"
               >
                  <h3 className="text-green-700 font-semibold">
                     {product.name}
                  </h3>
                  <p className="text-gray-700">Price: ₹{product.price}</p>
                  <p className="text-gray-700">Qty: {product.quantity}</p>
               </div>
            ))}
         </div>

         {/* Selected Products */}
         <h3 className="text-xl font-bold text-green-700 mb-2">
            Selected Items
         </h3>
         {selectedProducts.length === 0 && (
            <p className="text-gray-600 mb-4">No products selected.</p>
         )}

         <div className="space-y-4 mb-6">
            {selectedProducts.map((p) => (
               <div
                  key={p._id}
                  className="flex items-center justify-between p-4 bg-white border border-green-200 rounded-lg shadow-sm"
               >
                  <div>
                     <p className="font-semibold text-green-700">{p.name}</p>
                     <p className="text-gray-700">₹{p.price} each</p>
                  </div>

                  <div className="flex items-center gap-3">
                     <input
                        type="number"
                        min="1"
                        className="w-20 border border-green-300 rounded-lg px-2 py-1"
                        value={p.quantity}
                        onChange={(e) =>
                           updateQuantity(p._id, Number(e.target.value))
                        }
                     />

                     <p className="font-bold text-green-700">₹{p.total}</p>
                  </div>
                  <button
                     onClick={() => handleRemove(p._id)}
                     className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                     Remove
                  </button>
               </div>
            ))}
         </div>

         {/* Total */}
         <div className="text-right text-xl font-bold text-green-700 mb-4">
            Total Amount: ₹{totalAmount}
         </div>

         <div className="mb-6">
            <label className="block font-medium text-gray-800 mb-1">
               Payment Status
            </label>
            <select
               className="w-full border border-green-300 rounded-lg px-3 py-2"
               value={paymentStatus}
               onChange={(e) => setPaymentStatus(e.target.value)}
            >
               <option value="">-- Select Payment Status --</option>
               <option value="paid">Paid</option>
               <option value="pending">Pending</option>
            </select>
         </div>

         {/* Confirm Button */}
         <div className="text-right flex justify-end gap-4">
            <button
               onClick={() => navigate("/products")}
               className="px-6 py-3 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
            >
               Cancel
            </button>

            <button
               onClick={handleConfirm}
               className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
               Confirm Order
            </button>
         </div>
      </div>
   );
}
