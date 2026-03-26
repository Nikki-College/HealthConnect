"use client";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TiStarHalfOutline } from "react-icons/ti";
import { CiLocationOn } from "react-icons/ci";
import { Button } from "@/components/ui/button";
import Navbar from "../navbar/page";
import Footer from "@/components/Footer";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import DoctorFiltersBar from "@/components/DoctorFiltersBar";

const DoctorsList = () => {
  const searchParams = useSearchParams();
  const nameSearchQuery = searchParams.get("name")?.toLowerCase() || "";
  const locationSearchQuery = searchParams.get("location")?.toLowerCase() || "";
  console.log(nameSearchQuery, locationSearchQuery);

  const [filteredDoctor, setFilteredDoctor] = useState<any>([]);

  useEffect(() => {
    let queryUsed = "";
    let queryValue = "";
    if (nameSearchQuery) {
      queryUsed = "name";
      queryValue = nameSearchQuery;
    }
    if (locationSearchQuery) {
      queryUsed = "location";
      queryValue = locationSearchQuery;
    }
    const fetchDoctors = async () => {
      try {
        const res = await fetch(
          `http://localhost:3000/api/doctors?${queryUsed}=${queryValue}`
        );
        const data: any = await res.json();
        const result = data.filter((doctor: any) =>
          `${doctor.name}${doctor.speciality}`.toLocaleLowerCase()
        );
        setFilteredDoctor(result);
      } catch (error) {
        console.error("Failed to fetch doctors", error);
      }
    };
    fetchDoctors();
  }, [nameSearchQuery, locationSearchQuery]);

  return (
    <>
      <Navbar />
      <div className=" px-4 py-10 max-w-6xl mx-auto ">
        <h2 className="font-semibold text-3xl text-blue-900">
          Doctor's Avilable
        </h2>
        <p className="text-gray-600 text-sm mt-2">
          Book appointments with minimum wait-time and verified doctors
        </p>
        <div className=" space-y-6 mt-6">
          {filteredDoctor.map((doctor: any) => (
            <Card className="flex flex-col md:flex-row p-4 gap-6 shadow-md">
              <div className="flex-shrink-0">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-24 h-24 rounded-full object-cover border mb-2"
                />
              </div>
              <div className="flex-1">
                <CardHeader className="p-0">
                  <CardTitle className="text-blue-800 text-xl ">
                    {doctor.name}
                  </CardTitle>
                  <CardDescription className="text-gray-500 text-sm mt-1">
                    <p>{doctor.speciality}</p>
                    <p>{doctor.experience}</p>
                  </CardDescription>
                </CardHeader>
                <CardContent className=" p-0 mt-3 text-sm text-gray-700 space-y-1 ">
                  <p className="flex flex-row items-center gap-2">
                    <CiLocationOn className="text-blue-500" />
                    {doctor.location}
                  </p>
                  <p>
                    <strong>Fee:</strong>
                    {doctor.fee}
                  </p>
                  <p className="flex flex-row items-center gap-2">
                    <strong>Rating:</strong>
                    {doctor.rating}
                    <TiStarHalfOutline className="text-yellow-500" />
                  </p>
                  <p>{doctor.review}</p>
                </CardContent>

                <CardFooter className=" p-0 mt-4 flex gap-3">
                  <Button className="bg-blue-600 text-white hover:bg-blue-700">
                    Book Clinic Visit
                  </Button>
                  <Button variant="outline">Contact clinic</Button>
                </CardFooter>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default DoctorsList;
