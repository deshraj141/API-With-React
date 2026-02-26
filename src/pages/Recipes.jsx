import { useState, useEffect } from "react";
import axios from "axios";
import PageHeader from "../components/PageHeader";

function Recipes() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDefaultMeals();
  }, []);

  const fetchDefaultMeals = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/search.php?f=a",
      );
      setMeals(response.data.meals || []);
    } catch {
      setError("Failed to load recipes.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setMeals([]);

    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`,
      );

      if (response.data.meals) {
        setMeals(response.data.meals);
      } else {
        setError("No recipes found.");
      }
    } catch {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <PageHeader
        title="Recipes Explorer"
        subtitle="Discover meals from around the world."
        icon="🍳"
        kicker="Food & cooking"
      />

      <div className="row justify-content-center mb-5">
        <div className="col-lg-8">
          <div className="card border-0 p-2">
            <form onSubmit={handleSearch} className="d-flex gap-2">
              <input
                type="text"
                className="form-control form-control-lg border-0 bg-transparent py-4 ps-4"
                placeholder="PROBE RECIPE ARCHIVE..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="submit"
                className="btn btn-primary px-5 fw-bold"
                disabled={loading}
              >
                {loading ? "SEARCHING..." : "QUERY"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger bg-danger bg-opacity-10 border-danger border-opacity-20 text-danger text-center">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" />
        </div>
      )}

      <div className="row g-4 mt-3">
        {meals.map((meal) => (
          <div className="col-md-4" key={meal.idMeal}>
            <div className="card h-100 p-3 overflow-hidden">
              <div className="position-relative mb-4">
                <img
                  src={meal.strMealThumb}
                  className="rounded-4 w-100"
                  alt={meal.strMeal}
                  style={{ height: '240px', objectFit: 'cover' }}
                />
                <div className="badge-cyber position-absolute top-0 end-0 m-3 shadow-lg" style={{ background: 'rgba(3, 7, 18, 0.8)', border: '1px solid var(--color-primary)' }}>
                  {meal.strArea}
                </div>
              </div>
              <div className="card-body p-2 d-flex flex-column">
                <div className="text-accent small fw-bold text-uppercase mb-2" style={{ letterSpacing: '1px' }}>{meal.strCategory}</div>
                <h5 className="card-title fw-bold text-white mb-4">{meal.strMeal}</h5>
                <a
                  href={meal.strYoutube}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-primary mt-auto py-3 fw-bold rounded-3"
                >
                  DECODE RECIPE
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Recipes;
