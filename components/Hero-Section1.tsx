import React from "react";

export default function HeroSection1() {
  return (
    <div className="h-screen bg-[url('/rapcio-bg-1.gif')] bg-cover bg-center opacity-100">
      <p className="mb-[4rem]">
        <span className="text-4xl font-bold"> RAPCIO </span>is a
        digital platform that simplifies player registration and
        verification through secured QR codes licenses thus instant player
        verification promoting fairness and integrity within the sports sector.
      </p>
      <p className="mb-[4rem]">Lets revolutionize the sports sector together</p>
      <button className="bg-[#ffffff] p-2 text-black ml-[40%]">
        GET LICENSE
      </button>
    </div>
  );
}
