import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../app/hooks";

import { fetchShowById } from "../store/showsThunks";

import { selectSelectedShow, selectShowLoading } from "../store/showsSlice";

import SearchForm from "../components/SearchForm";
import Spinner from "../components/Spinner";

const ShowPage = () => {
  const { id } = useParams();

  const dispatch = useAppDispatch();

  const show = useAppSelector(selectSelectedShow);
  const loading = useAppSelector(selectShowLoading);

  useEffect(() => {
    if (id) {
      dispatch(fetchShowById(id));
    }
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="container mt-4">
        <SearchForm />
        <Spinner />
      </div>
    );
  }

  if (!show) {
    return (
      <div className="container mt-4">
        <SearchForm />
        <p className="mt-3">Show not found</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <SearchForm />

      <div className="mt-4">
        <h2>{show.name}</h2>

        {show.image && (
          <img src={show.image.medium} alt={show.name} className="mb-3" />
        )}

        <p>
          <strong>Language:</strong> {show.language}
        </p>

        <p>
          <strong>Status:</strong> {show.status}
        </p>

        <p>
          <strong>Premiered:</strong> {show.premiered}
        </p>

        <p>
          <strong>Rating:</strong> {show.rating?.average ?? "N/A"}
        </p>

        <div
          dangerouslySetInnerHTML={{
            __html: show.summary,
          }}
        />
      </div>
    </div>
  );
};

export default ShowPage;
