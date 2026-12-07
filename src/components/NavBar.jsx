import { useEffect, useState, useRef } from "react";
import useKey from "../hooks/useKey";

function NavBar({ movies, handleSearch }) {
  const [query, setQuery] = useState("");
  const inputEle = useRef();
  const callBack = () => {
    if (document.activeElement == inputEle.current) return;
    inputEle.current.focus();
    setQuery("");
  };
  useKey("Enter", callBack, "keydown");
  // useEffect(() => {
  //   inputEle.current.focus();
  //   const callback = (e) => {
  //     if (document.activeElement == inputEle.current) return;
  //     if (e.code == "Enter") {
  //       inputEle.current.focus();
  //       setQuery("");
  //     }
  //   };
  //   document.addEventListener("keydown", callback);
  //   return () => document.removeEventListener("keydown", callback);
  // }, []);
  useEffect(() => {
    const timer = setTimeout(() => handleSearch(query), 1000);
    return () => clearTimeout(timer);
  }, [handleSearch, query]);

  return (
    <nav className="nav-bar">
      <div className="logo">
        <span role="img">🍿</span>
        <h1>usePopcorn</h1>
      </div>
      <input
        ref={inputEle}
        className="search"
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => {
          e.stopPropogation;
          setQuery(e.target.value);
        }}
      />
      <p className="num-results">
        Found <strong>{movies.length}</strong> results
      </p>
    </nav>
  );
}

export default NavBar;
