"use client";
import { useRouter } from "next/navigation";
import { FaSearchLocation } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import Navbar from "@/app/navbar/page";
import { IoMdSearch } from "react-icons/io";
import Footer from "./Footer";
import { useState } from "react";

const HeroSection = () => {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && search.trim()) {
      router.push(`/listing?name=${search.trim()}`);
    }
  };

  const handleKeyDownLocation = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && location.trim()) {
      router.push(`/listing?location=${location.trim()}`);
    }
  };
  return (
    <>
      <Navbar />
      <div className="w-full h-screen relative overflow-hidden bg-black/30">
        <img
          src="/background.png"
          alt=""
          className=" absolute w-full h-full object-cover z-0 "
        />

        <div className="flex z-10 flex-col items-center h-full justify-center text-center px-4  relative  ">
          <h2 className="text-4xl text-black mb-4 font-bold ">
            Your home for health
          </h2>
          <h3 className="text-xl text-black mb-6 font-bold ">Find and Book</h3>
          <div className="flex flex-row m-4 items-center gap-4 bg-white shadow-lg p-4">
            <div className="flex flex-row items-center gap-2 border border-gray-300 rounded px-3 py-2 w-full ">
              <FaLocationDot className="text-gray-600" />
              <input
                type="text"
                placeholder="Enter Location "
                className="outline-none w-full"
                onChange={(e) => setLocation(e.target.value)}
                onKeyDown={handleKeyDownLocation}
              />
            </div>
            <div className="flex flex-row items-center gap-2 border border-gray-300 rounded px-3 py-2 w-full ">
              <IoMdSearch className="text-gray-600" />
              <input
                type="text"
                placeholder="Search doctors, clinics, hospitals, etc."
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleKeyDown}
                className=" outline-none w-full"
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default HeroSection;
