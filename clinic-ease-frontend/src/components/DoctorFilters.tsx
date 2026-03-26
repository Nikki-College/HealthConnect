// components/DoctorFilters.js
export default function DoctorFilters({ filters, setFilters }) {
  return (
    <div className="flex flex-wrap gap-4 mb-6">
      <input
        type="text"
        placeholder="Speciality"
        value={filters.speciality}
        onChange={(e) => setFilters({ ...filters, speciality: e.target.value })}
        className="p-2 border rounded"
      />
      <input
        type="text"
        placeholder="Location"
        value={filters.location}
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        className="p-2 border rounded"
      />
      <input
        type="number"
        placeholder="Min Rating"
        value={filters.rating}
        onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
        className="p-2 border rounded"
      />
      <input
        type="number"
        placeholder="Max Fee"
        value={filters.fee}
        onChange={(e) => setFilters({ ...filters, fee: e.target.value })}
        className="p-2 border rounded"
      />
    </div>
  );
}
