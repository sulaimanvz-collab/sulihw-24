import { Link } from "react-router-dom";

import type { SearchShowItem } from "../types";

interface Props {
  shows: SearchShowItem[];
}

const Autocomplete = ({ shows }: Props) => {
  if (shows.length === 0) {
    return null;
  }

  return (
    <div
      className="border bg-white position-absolute w-100"
      style={{ zIndex: 1000 }}
    >
      {shows.map((item) => (
        <Link
          key={item.show.id}
          to={`/shows/${item.show.id}`}
          className="d-block p-2 text-decoration-none border-bottom"
        >
          {item.show.name}
        </Link>
      ))}
    </div>
  );
};

export default Autocomplete;
