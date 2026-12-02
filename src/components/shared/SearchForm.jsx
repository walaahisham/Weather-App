import { useState } from "react";
import { SearchIcon } from "./Icons";

const SearchForm = ({ onSearch, loading = false }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const city = input.trim();

    if (!city || loading) return;

    onSearch(city);
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex w-full items-center gap-2 rounded-2xl border border-line bg-surface p-2 shadow-sm transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-500/10"
    >
      <span className="pl-2 text-muted">
        <SearchIcon />
      </span>

      <input
        type="search"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder="Search a city (e.g. Alexandria)"
        aria-label="City name"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent px-2 py-2.5 text-sm text-fg outline-none placeholder:text-muted"
      />

      <button
        type="submit"
        disabled={!input.trim() || loading}
        className="inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
};

export default SearchForm;