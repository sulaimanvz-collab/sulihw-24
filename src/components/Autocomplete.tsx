import { Link } from "react-router-dom";

import type { SearchShowItem } from "../types";

interface Props {
  shows: SearchShowItem[];
}

const Autocomplete = ({ shows }: Props) => {
  if (!shows.length) {
    return null;
  }

  return (
    <div
      className="list-group position-absolute w-100 shadow"
      style={{ zIndex: 1000 }}
    >
      {shows.map((item) => (
        <Link
          key={item.show.id}
          to={`/shows/${item.show.id}`}
          className="list-group-item list-group-item-action"
        >
          {item.show.name}
        </Link>
      ))}
    </div>
  );
};

export default Autocomplete;
