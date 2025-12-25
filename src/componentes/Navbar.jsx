import React from "react";

function Navbar() {
  return (
    <nav className="w-full bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-md">
      
      {/* Brand Name */}
      <h1 className="text-xl font-bold tracking-wide">
        Redux<span className="text-blue-400">App</span>
      </h1>

      {/* Login Button */}
      <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md transition">
        Login
      </button>

    </nav>
  );
}

export default Navbar;
