// CustomerModal.jsx
import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";

// Validation Schema
const schema = yup.object().shape({
   companyName: yup.string().required("Company name is required"),
   contactPerson: yup.string().required("Contact person is required"),
   phone: yup
      .string()
      .matches(/^[0-9]{10}$/g, "Enter valid 10-digit phone number")
      .required("Phone number is required"),
   email: yup.string().email("Invalid email").required("Email is required"),
   address: yup.string().required("Address is required"),
});

export default function CustomerModal({ isOpen, onClose }) {
   const {
      register,
      handleSubmit,
      formState: { errors },
   } = useForm({ resolver: yupResolver(schema) });

   if (!isOpen) return null;

   const onSubmitHandler = async (data) => {
      try {
         const res = await axios.post(
            "http://localhost:5000/api/v1/customers",
            data
         );

         if (res.data.status === "success") {
            toast.success("Customer added successfully!");

            // Send the new customer back to parent component

            onClose(); // Close modal
         } else {
            toast.error("Failed to add customer");
         }
      } catch (err) {
         console.log(err);
         toast.error("Something went wrong");
      }
   };

   return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-4">
         <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-green-700 mb-4">
               Add Customer
            </h2>

            <form
               onSubmit={handleSubmit(onSubmitHandler)}
               className="space-y-4"
            >
               {/* Company Name */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                     Company Name
                  </label>
                  <input
                     {...register("companyName")}
                     className="w-full px-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-600"
                  />
                  {errors.companyName && (
                     <p className="text-red-500 text-sm">
                        {errors.companyName.message}
                     </p>
                  )}
               </div>

               {/* Contact Person */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                     Contact Person
                  </label>
                  <input
                     {...register("contactPerson")}
                     className="w-full px-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-600"
                     placeholder="Name"
                  />
                  {errors.contactPerson && (
                     <p className="text-red-500 text-sm">
                        {errors.contactPerson.message}
                     </p>
                  )}
               </div>

               {/* Phone */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                     Phone
                  </label>
                  <input
                     {...register("phone")}
                     className="w-full px-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-600"
                  />
                  {errors.phone && (
                     <p className="text-red-500 text-sm">
                        {errors.phone.message}
                     </p>
                  )}
               </div>

               {/* Email */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                     Email
                  </label>
                  <input
                     {...register("email")}
                     className="w-full px-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-600"
                  />
                  {errors.email && (
                     <p className="text-red-500 text-sm">
                        {errors.email.message}
                     </p>
                  )}
               </div>

               {/* Address */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                     Address
                  </label>
                  <textarea
                     {...register("address")}
                     className="w-full px-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-600"
                  />
                  {errors.address && (
                     <p className="text-red-500 text-sm">
                        {errors.address.message}
                     </p>
                  )}
               </div>

               {/* Buttons */}
               <div className="flex justify-end gap-3 pt-3">
                  <button
                     type="button"
                     onClick={onClose}
                     className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                  >
                     Cancel
                  </button>

                  <button
                     type="submit"
                     className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                     Save Customer
                  </button>
               </div>
            </form>
         </div>
      </div>
   );
}
