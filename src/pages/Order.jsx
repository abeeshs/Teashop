import React, { useEffect, useState } from "react";
import OrdersList from "../components/Orders/OrderTable";
import axios from "axios";

const Order = () => {
   const [orders, setOrders] = useState([]);
   const [loading, setLoading] = useState(true);
   //    const dummyOrders = [
   //       {
   //          _id: "ORDER001",
   //          customerId: "CID001",
   //          customerName: "Tech Corp",
   //          items: [
   //             { productId: "P1", quantity: 2, price: 15, total: 30 },
   //             { productId: "P2", quantity: 1, price: 20, total: 20 },
   //          ],
   //          paymentStatus: "paid",
   //          totalAmount: 50,
   //          createdAt: "2025-01-12T11:20:41.860Z",
   //          invoiceId: "INV001",
   //       },
   //       {
   //          _id: "ORDER002",
   //          customerId: "CID002",
   //          customerName: "Green Foods",
   //          items: [{ productId: "P3", quantity: 5, price: 10, total: 50 }],
   //          paymentStatus: "pending",
   //          totalAmount: 50,
   //          createdAt: "2025-01-15T09:14:00.860Z",
   //          invoiceId: "INV002",
   //       },
   //    ];

   useEffect(() => {
      const fetchOrders = async () => {
         try {
            const res = await axios.get("http://localhost:5000/api/v1/sales");
            setOrders(res.data.data); // api returns { status, results, data }
         } catch (error) {
            console.error("Error fetching orders:", error);
         } finally {
            setLoading(false);
         }
      };

      fetchOrders();
   }, []);

   if (loading)
      return (
         <p className="text-center mt-10 text-green-700">Loading orders...</p>
      );
   return <OrdersList orders={orders} />;
};

export default Order;
