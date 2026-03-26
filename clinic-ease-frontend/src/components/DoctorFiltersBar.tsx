// components/DoctorFiltersBar.tsx
import React from "react";

type Props = {
  filters: {
    gender?: string;
    stories?: string;
    experience?: string;
    // add other filters if needed
  };
  setFilters: (filters: any) => void;
};

export default function DoctorFiltersBar({ filters, setFilters }: Props) {
  const handleChange = (key: string, value: string) => {
    setFilters((prev: any) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="w-full overflow-x-auto bg-blue-100 flex space-x-4 border-b py-2 mb-4">
      <select
        className="border px-3 py-1 rounded"
        onChange={(e) => handleChange("gender", e.target.value)}
        value={filters.gender || ""}
      >
        <option value="">Gender</option>
        <option value="female">Female</option>
        <option value="male">Male</option>
      </select>

      <select
        className="border px-3 py-1 rounded"
        onChange={(e) => handleChange("stories", e.target.value)}
        value={filters.stories || ""}
      >
        <option value="">Patient Stories</option>
        <option value="high">100+ Stories</option>
        <option value="low">Less Stories</option>
      </select>

      <select
        className="border px-3 py-1 rounded"
        onChange={(e) => handleChange("experience", e.target.value)}
        value={filters.experience || ""}
      >
        <option value="">Experience</option>
        <option value="high">10+ years</option>
        <option value="mid">5-10 years</option>
        <option value="low">Below 5 years</option>
      </select>

      {/* Add more dropdowns/buttons for filters like consultation fee, availability, etc. */}
    </div>
  );
}
