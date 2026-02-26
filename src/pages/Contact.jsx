import { useState } from "react";
import PageHeader from "../components/PageHeader";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setErrors({});
    }
  };

  if (submitted) {
    return (
      <div className="container">
        <PageHeader
          title="Get In Touch"
          subtitle="Thanks for reaching out. We’ve received your message and will respond as soon as possible."
          icon="📨"
          kicker="Contact"
        />
        <div className="row justify-content-center mt-3">
          <div className="col-lg-6">
            <div className="card border-0 shadow-lg text-center p-5">
              <div className="display-3 mb-4">🎉</div>
              <h2 className="fw-bold text-primary">Message Sent!</h2>
              <p className="text-muted mt-3">
                Thanks for reaching out. We appreciate your time and will
                respond as soon as possible.
              </p>
              <button
                className="btn btn-outline-primary mt-4"
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <PageHeader
        title="Get In Touch"
        subtitle="Have a question, feedback, or suggestion? We’d love to hear from you."
        icon="💬"
        kicker="Contact"
      />

      <div className="row g-5">
        <div className="col-lg-5">
          <div className="card h-100 p-5 border-0">
            <h4 className="fw-bold mb-5 text-gradient">Liaison Terminal</h4>
            <div className="space-y-5">
              <div className="mb-4">
                <div className="text-accent small fw-bold text-uppercase mb-2" style={{ letterSpacing: '2px' }}>Encryption Node</div>
                <div className="h5 fw-bold text-white">uplink-01@apihub.ia</div>
              </div>
              <div className="mb-4">
                <div className="text-accent small fw-bold text-uppercase mb-2" style={{ letterSpacing: '2px' }}>Direct Frequency</div>
                <div className="h5 fw-bold text-white">+91 911 XXX XXXX</div>
              </div>
              <div className="mb-4">
                <div className="text-accent small fw-bold text-uppercase mb-2" style={{ letterSpacing: '2px' }}>Physical Vector</div>
                <div className="h5 fw-bold text-white">Grid Sector 62, Noida Core</div>
              </div>
            </div>
            
            <div className="mt-auto p-4 rounded-4 bg-primary bg-opacity-10 border border-primary border-opacity-20">
              <p className="text-muted small mb-0 fw-medium">
                Our frequency response team is active 24/7. Average response ping: 1.2ms.
              </p>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card p-5 border-0">
            <h4 className="fw-bold mb-5 text-gradient">Secure Transmission</h4>
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-4">
                <label className="form-label small fw-bold text-muted text-uppercase mb-2">Subject Identity</label>
                <input
                  type="text"
                  name="name"
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter identification name"
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="mb-4">
                <label className="form-label small fw-bold text-muted text-uppercase mb-2">Digital Address</label>
                <input
                  type="email"
                  name="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="protocol://user.domain.com"
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="mb-5">
                <label className="form-label small fw-bold text-muted text-uppercase mb-2">Data Payload</label>
                <textarea
                  name="message"
                  rows="5"
                  className={`form-control ${errors.message ? "is-invalid" : ""}`}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Transmit your message here..."
                />
                {errors.message && <div className="invalid-feedback">{errors.message}</div>}
              </div>

              <button type="submit" className="btn btn-primary w-100 py-3 shadow-sm h5 fw-bold">
                Deploy Transmission
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
