import React from "react";

// type DoctorCardProps = {
//   name: string;
//   experience: string;
//   location: string;
//   fees: string;
//   stories: string;
//   rating: string;
//   imageUrl?: string;
// };

// const DoctorCard: React.FC<DoctorCardProps> = ({
//   name,
//   experience,
//   location,
//   fees,
//   stories,
//   rating,
//   imageUrl = "/doctor-placeholder.png",
// }) => {
//   return (
//     <div className="border p-4 rounded-md shadow-sm mb-4 bg-white">
//       <div className="flex items-start gap-4">
//         <img
//           src={imageUrl}
//           alt={name}
//           className="w-16 h-16 rounded-full object-cover"
//         />
//         <div className="flex-1">
//           <h2 className="text-lg font-semibold">{name}</h2>
//           <p className="text-sm text-gray-600">{experience}</p>
//           <p className="text-sm">{location}</p>
//           <p className="text-sm font-medium mt-1">₹{fees}</p>
//           <p className="text-sm mt-1">{stories} Patient Stories</p>
//           <p className="text-sm text-green-600 font-medium">{rating}% Rating</p>
//           <button className="mt-2 px-4 py-1 bg-blue-500 text-white rounded">
//             Book Clinic Visit
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DoctorCard;
type Doctor = {
  id: number;
  name: string;
  experience: string;
  location: string;
  fees: string;
  stories: string;
  rating: string;
  imageUrl?: string;
};

type DoctorCardProps = {
  doctor: Doctor;
};

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  return (
    <div className="border p-4 rounded-md shadow-sm mb-4 bg-white">
      <div className="flex items-start gap-4">
        <img
          src={doctor.imageUrl || "/doctor-placeholder.png"}
          alt={doctor.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="flex-1">
          <h2 className="text-lg font-semibold">{doctor.name}</h2>
          <p className="text-sm text-gray-600">{doctor.experience}</p>
          <p className="text-sm">{doctor.location}</p>
          <p className="text-sm font-medium mt-1">₹{doctor.fees}</p>
          <p className="text-sm mt-1">{doctor.stories} Patient Stories</p>
          <p className="text-sm text-green-600 font-medium">
            {doctor.rating}% Rating
          </p>
          <button className="mt-2 px-4 py-1 bg-blue-500 text-white rounded">
            Book Clinic Visit
          </button>
        </div>
      </div>
    </div>
  );
};
