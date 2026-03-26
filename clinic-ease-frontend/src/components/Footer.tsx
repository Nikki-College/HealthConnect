import { TbMessages } from "react-icons/tb";
import { MdAddShoppingCart } from "react-icons/md";
import { FaBookMedical } from "react-icons/fa";
import { GrTest } from "react-icons/gr";
import { LiaReadme } from "react-icons/lia";
import { PiFirstAidKitLight } from "react-icons/pi";
const Footer = () => {
  return (
    <div className="w-full bg-gray-100 py-10 px-6">
      <div className="grid  grid-cols-6 gap-6 justify-items-center text-center  ">
        <div className="flex items-center flex-col gap-2">
          <TbMessages className=" text-2xl text-blue-700" />
          <h6 className="text-gray-800 text-sm font-medium">
            Consult with doctor
          </h6>
        </div>
        <div className="flex items-center flex-col gap-2">
          <MdAddShoppingCart className=" text-2xl text-blue-700" />
          <h6 className="text-gray-800 text-sm font-medium">Order Medicines</h6>
        </div>
        <div className="flex items-center flex-col gap-2">
          <FaBookMedical className=" text-2xl text-blue-700" />
          <h6 className="text-gray-800 text-sm font-medium">
            View Medical records
          </h6>
        </div>
        <div className="flex items-center flex-col gap-2">
          <GrTest className=" text-2xl text-blue-700" />
          <h6 className="text-gray-800 text-sm font-medium">Book test</h6>
        </div>
        <div className="flex items-center flex-col gap-2">
          <LiaReadme className=" text-2xl text-blue-700" />
          <h6 className="text-gray-800 text-sm font-medium">Read articles</h6>
        </div>
        <div className="flex items-center flex-col gap-2">
          <PiFirstAidKitLight className=" text-2xl text-blue-700" />
          <h6 className="text-gray-800 text-sm font-medium">
            For health care providers
          </h6>
        </div>
      </div>
    </div>
  );
};
export default Footer;
