import React from "react";

export default function Footer() {
  return (
    <div className="bg-[#FFFFFF]">
      <h4 className="flex justify-center text-3xl font-bold text-[#413FEC]">
        Core Values
      </h4>
      <div className="border-b-2 flex items-center justify-center gap-8 mb-5 p-3">
        <p className="font-bold text-gray-700">.Integrity</p>
        <p className="font-bold text-gray-700">.Fairness</p>
        <p className="font-bold text-gray-700">.Respect</p>
        <p className="font-bold text-gray-700">.Discipline</p>
      </div>
    </div>
  );
}
