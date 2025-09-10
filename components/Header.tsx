import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <div className="flex items-center justify-between bg-gray-500">
      <div className="w-[6rem] mx-6 my-6">
        <img src="./rapcio-logo.png" alt="" className="rounded-2xl" />
      </div>

      <nav className="flex justify-between gap-8 p-4 bg-[#FFFF] rounded-2xl">
        <Link href="/" className="bg-[#000000] p-2 rounded-md transition">
          HOME
        </Link>
        <Link href="/login" className="bg-[#000000] p-2 rounded-md transition">
          REGISTER
        </Link>
        <Link href="/verify" className="bg-[#000000] p-2 rounded-md transition">
          VERIFY
        </Link>
      </nav>
      <div className="sign-up flex gap-2 bg-[#FFFFFF] p-4 rounded-2xl items-center">
        <a href="" className="bg-[#000000] p-2 rounded-md">
          Login
        </a>
        <p className="text-black">OR</p>
        <a href="" className="bg-[#000000] p-2 rounded-md">
          Sign-up
        </a>
      </div>
    </div>
  );
}
