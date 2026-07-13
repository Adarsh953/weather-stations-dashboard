import { useRef } from "react";

function SearchBar({ searchText, setSearchText }) {

  const inputRef = useRef();

  function handleChange(event) {
    setSearchText(event.target.value);
  }

  function clearSearch() {
    setSearchText("");
    inputRef.current.focus();
  }

  return (
    <div className="search-container">

      <input
        ref={inputRef}
        className="search"
        type="text"
        placeholder="Search State..."
        value={searchText}
        onChange={handleChange}
      />

      <button onClick={clearSearch}>
        Clear
      </button>

    </div>
  );
}

export default SearchBar;