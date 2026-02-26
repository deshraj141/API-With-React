import { useEffect, useState } from "react";
import axios from "axios";
import PageHeader from "../components/PageHeader";

function News() {
  const defaultNews = [
    {
      title: "India launches new space mission",
      description: "ISRO announces a new milestone in space exploration.",
      url: "#",
      urlToImage: "https://via.placeholder.com/400x200",
    },
    {
      title: "Global markets see major growth",
      description: "Stock markets rally amid positive economic outlook.",
      url: "#",
      urlToImage: "https://via.placeholder.com/400x200",
    },
    {
      title: "AI continues to reshape technology",
      description: "Artificial Intelligence dominates tech industry trends.",
      url: "#",
      urlToImage: "https://via.placeholder.com/400x200",
    },
  ];

  const [articles, setArticles] = useState(defaultNews);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTopHeadlines = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `https://newsapi.org/v2/top-headlines?country=in&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`,
      );

      if (res.data.articles.length > 0) {
        setArticles(res.data.articles);
      } else {
        setArticles(defaultNews);
      }
    } catch (error) {
      setArticles(defaultNews);
    } finally {
      setLoading(false);
    }
  };

  const searchNews = async (query) => {
    try {
      setLoading(true);

      const res = await axios.get(
        `https://newsapi.org/v2/everything?q=${query}&sortBy=publishedAt&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`,
      );

      if (res.data.articles.length > 0) {
        setArticles(res.data.articles);
      } else {
        setArticles(defaultNews);
      }
    } catch (error) {
      setArticles(defaultNews);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTopHeadlines();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      searchNews(search);
    }
  };

  return (
    <div className="container">
      <PageHeader
        title="News Hub"
        subtitle="Browse top headlines or search for news from around the web."
        icon="📰"
        kicker="Latest updates"
      />

      <form onSubmit={handleSearch} className="row g-3 mb-5">
        <div className="col-md-9">
          <div className="card border-0 p-2">
            <input
              type="text"
              className="form-control form-control-lg border-0 bg-transparent py-3 ps-3"
              placeholder="SCAN GLOBAL HEADLINES..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-3">
          <button className="btn btn-primary btn-lg w-100 py-3 fw-bold">
            PULL INTEL
          </button>
        </div>
      </form>

      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status" />
        </div>
      )}

      <div className="row g-4">
        {articles.map((article, index) => {
          const imgSrc =
            article &&
            article.urlToImage &&
            String(article.urlToImage).startsWith("http")
              ? article.urlToImage
              : "https://via.placeholder.com/400x200?text=Signal+Lost";

          return (
            <div key={index} className="col-md-4">
              <div className="card h-100 p-3 overflow-hidden">
                <img
                  src={imgSrc}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://via.placeholder.com/400x200?text=Data+Corrupted";
                  }}
                  className="rounded-4 w-100 mb-4"
                  alt={article.title || "news"}
                  style={{
                    height: "200px",
                    objectFit: "cover",
                    filter: "grayscale(0.2) brightness(0.8)",
                  }}
                />
                <div className="card-body p-2 d-flex flex-column">
                  <div
                    className="text-accent small fw-bold text-uppercase mb-2"
                    style={{ letterSpacing: "1px" }}
                  >
                    Global Feed
                  </div>
                  <h6
                    className="fw-bold mb-3 text-white"
                    style={{ minHeight: "3rem" }}
                  >
                    {article.title}
                  </h6>
                  <p
                    className="text-muted small mb-5"
                    style={{ lineHeight: "1.6" }}
                  >
                    {article.description}
                  </p>
                  <div className="mt-auto pt-4 border-top border-white border-opacity-5">
                    {article && article.url ? (
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary w-100 py-2 fw-bold"
                      >
                        FULL PROTOCOL
                      </a>
                    ) : (
                      <button
                        className="btn btn-outline-secondary w-100"
                        disabled
                      >
                        LOCKED
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default News;
