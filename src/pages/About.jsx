import PageHeader from "../components/PageHeader";

function About() {
  return (
    <div className="container">
      <PageHeader
        title="About API Hub"
        subtitle="A scalable multi-API React platform demonstrating real-world integrations, dynamic routing, and modern UI design."
        icon="✨"
        kicker="Overview"
      />

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card h-100 p-5">
            <h4 className="fw-bold mb-5 text-gradient">Integrated Services</h4>
            <div className="space-y-4">
              <div className="p-4 rounded-4 bg-glass mb-3">
                <div className="fw-bold text-white mb-1">🌤️ Weather Intelligence</div>
                <div className="text-muted small">Global precision forecasting powered by high-frequency meteorological APIs.</div>
              </div>
              <div className="p-4 rounded-4 bg-glass mb-3">
                <div className="fw-bold text-white mb-1">🛒 Commerce Engine</div>
                <div className="text-muted small">Dynamic product indexing and detailed inventory analysis.</div>
              </div>
              <div className="p-4 rounded-4 bg-glass mb-3">
                <div className="fw-bold text-white mb-1">🍳 Culinery Database</div>
                <div className="text-muted small">Algorithmic recipe discovery with detailed nutritional parameters.</div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card h-100 p-5">
            <h4 className="fw-bold mb-5 text-gradient">Neural Stack</h4>
            <div className="row g-3">
              <div className="col-6"><div className="p-4 bg-glass rounded-4 text-center small fw-bold text-white">React 18</div></div>
              <div className="col-6"><div className="p-4 bg-glass rounded-4 text-center small fw-bold text-white">Vite + HMR</div></div>
              <div className="col-6"><div className="p-4 bg-glass rounded-4 text-center small fw-bold text-white">Axios Node</div></div>
              <div className="col-6"><div className="p-4 bg-glass rounded-4 text-center small fw-bold text-white">Bootstrap 5</div></div>
            </div>

            <hr className="my-5 opacity-10" />

            <p className="text-muted small mb-0 lead" style={{ lineHeight: '1.8' }}>
              Designed with a modular micro-frontend philosophy, ensuring each module 
              operates as a standalone neural node within the larger API Hub network.
            </p>
          </div>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-lg-12">
          <div className="card border-0 p-5 text-center overflow-hidden position-relative">
            <div className="hero-glow" style={{ top: '-50%', left: '30%', background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)', opacity: '0.2' }}></div>
            <h4 className="fw-bold mb-4 text-white">Our Engineering Philosophy</h4>
            <p className="text-muted lead mb-5 mx-auto" style={{ maxWidth: '800px' }}>
              We believe in high-contrast data visualization. Information should not just be 
              available — it should be breathtakingly clear.
            </p>
            <div className="d-flex justify-content-center gap-2">
              <span className="badge-cyber">High Performance</span>
              <span className="badge-cyber">Edge Integration</span>
              <span className="badge-cyber">Scalable Core</span>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-12 text-center">
          <h4 className="fw-bold mb-4">Future Enhancements</h4>
        </div>

        <div className="col-md-4 text-center">
          <div className="card p-4">
            🚀 Add Authentication System
          </div>
        </div>

        <div className="col-md-4 text-center">
          <div className="card p-4">
            🌙 Dark Mode Support
          </div>
        </div>

        <div className="col-md-4 text-center">
          <div className="card p-4">
            📊 Dashboard Analytics
          </div>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-12 text-center text-muted">
          <hr />
          <p>
            Designed to simulate real-world application architecture using
            modern frontend development practices.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
