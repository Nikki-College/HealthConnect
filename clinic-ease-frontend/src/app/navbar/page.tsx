"use client";
import LoginModal from "@/components/LoginModal";
import { use, useState } from "react";
const Navbar = () => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className="flex justify-between items-center px-10 py-4 shadow-md bg-white">
      <div className="flex gap-6">
        <div>Find Doctors</div>
        <div>Video consult</div>
        <div>Surgeries</div>
      </div>
      <div className="flex gap-6 items-center">
        <div className="flex items-center  gap-2">
          For Corporates
          <select name="" id="" className="p-2"></select>
          <div className="flex items-center  gap-2">
            For Providers
            <select name="" id="" className=" p-2"></select>
          </div>
          <div className="flex items-center  gap-2">
            Security & help
            <select name="" id="" className=" p-2"></select>
            <button
              className="px-4 py-2 border-solid rounded outline"
              onClick={() => setOpenModal(true)}
            >
              Login/signup
            </button>
          </div>
          {openModal && (
            <LoginModal open={openModal} onClose={() => setOpenModal(false)} />
          )}
        </div>
      </div>
    </div>
  );
};
export default Navbar;
