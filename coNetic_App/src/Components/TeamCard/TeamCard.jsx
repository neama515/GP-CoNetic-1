import React from "react";

export default function TeamCard({ name, role, avatarUrl }) {
  return (
    <div className="bg-white shadow-xl rounded-xl overflow-hidden hover:scale-105 hover:shadow-2xl transition duration-300 text-center ">
      {/* Banner-style image */}
      <img
        className="w-full h-52 object-contain "
        src={avatarUrl}
        alt={`${name} Banner`}
      />

      {/* Content */}
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
        <p className="text-sm text-gray-500">{role}</p>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mt-3 text-gray-400">
          <a href="#" className="hover:text-blue-500">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="#" className="hover:text-black">
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
