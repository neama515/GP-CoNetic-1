import React from "react";


export default function TeamCard({ name, role, avatarUrl }) {
  return (
      <div className="text-center shadow-md bg-white rounded-[10px] py-10 text-gray-500 hover:scale-105 transition cursor-pointer">
      <img className="mx-auto mb-4 w-36 h-36 rounded-full" src={avatarUrl} alt={`${name} Avatar`} />
      <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 ">
        <a href="#">{name}</a>
      </h3>
      <p>{role}</p>
    </div>
  );
}
