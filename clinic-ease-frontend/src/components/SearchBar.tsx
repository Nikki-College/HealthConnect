"use client";

import { useState } from "react";

interface Props {
  onSearch: (name: string, location: string) => void;
}

export default function SearchBar({ onSearch }: Props) {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(name.trim(), location.trim());
  };

  return (
    <form onSubmit={handleSearch} className="flex gap-2 items-center">
      <input
        type="text"
        placeholder="Search by name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border px-2 py-1 rounded"
      />
      <input
        type="text"
        placeholder="Search by location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="border px-2 py-1 rounded"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-1 rounded"
      >
        Search
      </button>
    </form>
  );
}
