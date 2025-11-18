import { RouterProvider, createBrowserRouter } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import AppLayout from "../pages/AppLayout";
import Products from "../pages/Products";
import OrderForm from "../components/Products/OrderForm";
import Order from "../pages/Order";

const Body = () => {
   const appRouter = createBrowserRouter([
      {
         path: "/",
         element: <AppLayout />,
         children: [
            {
               path: "/",
               element: <Dashboard />,
            },
            {
               path: "/products",
               element: <Products />,
            },
            {
               path: "/create-order",
               element: <OrderForm />,
            },
            {
               path: "/orders",
               element: <Order />,
            },
         ],
      },
   ]);

   return (
      <div>
         <RouterProvider router={appRouter} />
      </div>
   );
};

export default Body;
