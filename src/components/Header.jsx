import React from "react";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-green-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        
        {/* Logo / App Name */}
        <h1 className="text-2xl font-bold text-green-700">
          The Tea Shop
        </h1>

        {/* Search Bar */}
        <div className="flex-1 mx-6">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-4 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50"
          />
        </div>

        {/* Login Button */}
        <button className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
          Login
        </button>
      </div>
    </header>
  );
}
