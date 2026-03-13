import { useCallback, useEffect, useReducer, useState } from "react";
import "./App.css";
import Gallery from "./components/Gallery";
import Navbar from "./components/Navbar";
import favReducer from "./reducer/favReducer";

function App() {
  const [search, setSearch] = useState("");

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);
  // importing favourite reducer
  const [favourites, dispatch] = useReducer(favReducer, [], () => {
    const saved = localStorage.getItem("fav");
    return saved ? JSON.parse(saved) : [];
  });

  // save to local storage when favoutite changes
  useEffect(() => {
    localStorage.setItem("fav", JSON.stringify(favourites));
  }, [favourites]);
  return (
    <>
      <Navbar search={search} setSearch={handleSearch} />
      <Gallery search={search} favourites={favourites} dispatch={dispatch} />
    </>
  );
}

export default App;
