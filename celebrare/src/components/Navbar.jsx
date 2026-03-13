import { FaSearch } from "react-icons/fa";

function Navbar({ search, setSearch }) {
  return (
    <div className="w-full bg-blue-600 text-white px-4 py-3 flex items-center">
      <div className="text-2xl font-bold">Gallery</div>

      <div className="flex-1 flex justify-center">
        <div className="relative">
          <FaSearch className="absolute top-3 left-3 text-gray-500" />

          <input
            type="text"
            placeholder="Search by author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-3 py-2 rounded w-64 text-white border focus:outline-none focus:ring-2 "
          />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
