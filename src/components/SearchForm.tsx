import { useState } from "react";

import { useAppDispatch, useAppSelector } from "../app/hooks";

import { fetchShows } from "../store/showsThunks";

import { selectSearchResults } from "../store/showsSlice";

import Autocomplete from "./Autocomplete";

const SearchForm = () => {
  const dispatch = useAppDispatch();

  const shows = useAppSelector(selectSearchResults);

  const [query, setQuery] = useState("");

  const onChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    setQuery(value);

    if (value.trim().length > 1) {
      await dispatch(fetchShows(value));
    }
  };

  return (
    <div className="position-relative" style={{ maxWidth: "500px" }}>
      <label className="form-label">Search for TV Show:</label>

      <input
        type="text"
        className="form-control"
        value={query}
        onChange={onChange}
      />

      <Autocomplete shows={shows} />
    </div>
  );
};

export default SearchForm;
