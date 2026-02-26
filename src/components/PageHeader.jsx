function PageHeader({ title, subtitle, icon, kicker, actions }) {
  return (
    <div className="page-header">
      <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div>
          {kicker ? (
            <div className="page-kicker fw-semibold small mb-2">{kicker}</div>
          ) : null}
          <h1 className="display-6 fw-bold mb-2 text-gradient">
            {icon ? <span className="me-2">{icon}</span> : null}
            {title}
          </h1>
          {subtitle ? <p className="lead mb-0 page-subtitle">{subtitle}</p> : null}
        </div>
        {actions ? <div className="d-flex flex-wrap gap-2">{actions}</div> : null}
      </div>
    </div>
  );
}

export default PageHeader;

