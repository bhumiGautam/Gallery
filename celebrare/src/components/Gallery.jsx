import useFetchPhotos from "../hooks/useFetchPhotos";
import { FaHeart } from "react-icons/fa";
import Spinner from "./Spinner";
import { useMemo } from "react";

function Gallery({ search, favourites, dispatch }) {
  const { photos, loading, error } = useFetchPhotos();

  const filtered = useMemo(() => {
    return photos.filter((p) =>
      p.author?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [photos, search]);

  if (loading) return <Spinner />;

  if (error) return <h2>{error}</h2>;

  const isFav = (id) => {
    return favourites.find((item) => item.id === id);
  };

  return (
    <div className="p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            <img
              src={p.download_url}
              alt=""
              className="w-full h-48 object-cover"
            />

            <div className="p-3 flex justify-between items-center">
              <p className="font-semibold text-gray-700">{p.author}</p>

              <button
                onClick={() => dispatch({ type: "TOGGLE", payload: p })}
                className={
                  isFav(p.id)
                    ? "text-red-500 text-xl hover:scale-110 transition"
                    : "text-gray-600 text-xl hover:scale-110 transition"
                }
              >
                <FaHeart />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
