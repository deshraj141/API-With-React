import { useEffect, useState } from "react";
import axios from "axios";
import PageHeader from "../components/PageHeader";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovies = async (query) => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_MOVIES_API_KEY}&s=${query}`,
      );

      if (res.data.Response === "True") {
        setMovies(res.data.Search);
      } else {
        setError("No movies found.");
        setMovies([]);
      }
    } catch (err) {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies("Avengers");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      fetchMovies(search);
    }
  };

  return (
    <div className="container">
      <PageHeader
        title="Movie Explorer"
        subtitle="Search and discover movies powered by the OMDb API."
        icon="🎬"
        kicker="Entertainment"
      />

      <form onSubmit={handleSearch} className="row g-3 mb-5">
        <div className="col-md-9">
          <div className="card border-0 p-2">
            <input
              type="text"
              className="form-control form-control-lg border-0 bg-transparent py-3 ps-3"
              placeholder="SEARCH MOVIES, SERIES, ARCHIVES..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-3">
          <button className="btn btn-primary btn-lg w-100 py-3 fw-bold">
            EXECUTE SEARCH
          </button>
        </div>
      </form>

      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status" />
        </div>
      )}
      {error && (
        <div
          className="alert alert-danger bg-danger bg-opacity-10 border-danger border-opacity-20 text-danger text-center"
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="row g-4">
        {movies.map((movie) => (
          <div key={movie.imdbID} className="col-sm-6 col-lg-3">
            <div className="card h-100 p-3 overflow-hidden">
              <div className="position-relative mb-4">
                <img
                  src={
                    movie.Poster !== "N/A"
                      ? movie.Poster
                      : "https://via.placeholder.com/300x450?text=No+Data"
                  }
                  className="rounded-4 w-100"
                  alt={movie.Title}
                  style={{
                    height: "360px",
                    objectFit: "cover",
                    filter: "brightness(0.9)",
                  }}
                />
                <div
                  className="badge-cyber position-absolute top-0 end-0 m-3"
                  style={{ background: "rgba(3, 7, 18, 0.8)" }}
                >
                  {movie.Year}
                </div>
              </div>
              <div className="card-body p-2 d-flex flex-column">
                <div
                  className="text-accent small fw-bold text-uppercase mb-2"
                  style={{ letterSpacing: "2px" }}
                >
                  VOD NODE
                </div>
                <h6
                  className="fw-bold mb-3 text-white h6"
                  style={{ minHeight: "2.5rem" }}
                >
                  {movie.Title}
                </h6>
                <div className="mt-auto pt-3 border-top border-white border-opacity-5">
                  <div className="btn btn-outline-primary btn-sm w-100 rounded-3 fw-bold py-2">
                    ACCESS DATA
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
