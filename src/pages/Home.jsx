import { Link } from "react-router-dom";

function Home() {
  const apps = [
    {
      to: "/weather",
      icon: "🌤️",
      title: "Weather App",
      desc: "Get real-time weather data for any city worldwide.",
    },
    {
      to: "/products",
      icon: "🛒",
      title: "E-Commerce Store",
      desc: "Browse products, view details, and dynamic routing.",
    },
    {
      to: "/movies",
      icon: "🎬",
      title: "Movies App",
      desc: "Discover trending movies and search by title.",
    },
    {
      to: "/recipes",
      icon: "🍳",
      title: "Recipes Explorer",
      desc: "Search recipes with ingredients & instructions.",
    },
    {
      to: "/news",
      icon: "📰",
      title: "News Feed",
      desc: "Stay updated with real-time headlines.",
    },
  ];

  return (
    <div className="container py-5">
      <div className="row mb-5 justify-content-center position-relative">
        <div className="hero-glow" style={{ top: '-10%', left: '10%' }}></div>
        <div className="hero-glow" style={{ bottom: '-10%', right: '10%', background: 'radial-gradient(circle, rgba(217, 70, 239, 0.1) 0%, transparent 70%)' }}></div>
        
        <div className="col-lg-10 text-center py-5">
          <h1 className="display-3 fw-bold mb-3">
            Next-Gen <span className="text-gradient">API Ecosystem</span>
          </h1>
          <p className="lead mb-5 text-muted mx-auto" style={{ maxWidth: '750px' }}>
            Experience the future of data integration. Our high-performance dashboard 
            unifies real-time intelligence into a singular, breathtaking interface.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-4">
            <Link to="/products" className="btn btn-primary btn-lg px-5 py-3">
              Launch Platform
            </Link>
            <Link to="/about" className="btn btn-outline-primary btn-lg px-5 py-3">
              Explore Docs
            </Link>
          </div>
        </div>
      </div>

      <div className="row g-4 pt-5">
        <div className="col-12 mb-5">
          <div className="d-flex align-items-center gap-3">
            <h2 className="h4 fw-bold mb-0">Core Intelligence Modules</h2>
            <div className="flex-grow-1 bg-border" style={{ height: '1px' }}></div>
          </div>
        </div>
        {apps.map((app) => (
          <div key={app.to} className="col-md-6 col-lg-4">
            <Link to={app.to} className="text-decoration-none">
              <div className="card h-100 p-5">
                <div className="display-4 mb-4" style={{ filter: 'drop-shadow(0 0 10px rgba(99, 102, 241, 0.3))' }}>{app.icon}</div>
                <h4 className="fw-bold mb-2 text-white">{app.title}</h4>
                <p className="text-muted small mb-0">{app.desc}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
