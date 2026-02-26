import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return
    const fetchProduct = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        )
        setProduct(response.data)
      } catch (err) {
        setError('Product not found. Please check the URL and try again.')
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Loading product...</p>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
          <Link to="/products" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-10">
        <nav aria-label="breadcrumb" className="mb-5">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item">
              <Link to="/" className="text-decoration-none text-muted">Core</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to="/products" className="text-decoration-none text-muted">Inventory</Link>
            </li>
            <li className="breadcrumb-item active fw-bold text-primary" aria-current="page">
              Node Details
            </li>
          </ol>
        </nav>
        
        <div className="card border-0 p-0 overflow-hidden">
          <div className="row g-0">
            <div className="col-md-5">
              <div
                className="bg-white d-flex align-items-center justify-content-center p-5 border-end border-white border-opacity-10 h-100"
                style={{ minHeight: '500px' }}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="img-fluid"
                  style={{ maxHeight: '400px', objectFit: 'contain', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))' }}
                />
              </div>
            </div>
            <div className="col-md-7">
              <div className="card-body p-5">
                <div className="badge-cyber mb-4">{product.category}</div>
                <h1 className="fw-bold mb-4 text-white display-5">{product.title}</h1>
                <div className="display-4 fw-bold text-gradient mb-5">${product.price.toFixed(2)}</div>
                
                <div className="mb-5">
                  <h6 className="fw-bold text-uppercase small text-muted mb-3" style={{ letterSpacing: '2px' }}>Structural Overview</h6>
                  <p className="card-text text-muted h5" style={{ lineHeight: '1.8', fontWeight: '400' }}>{product.description}</p>
                </div>

                <div className="d-flex gap-4 mt-5">
                  <button className="btn btn-primary btn-lg px-5 py-3 shadow-lg fw-bold">ACQUIRE ASSET</button>
                  <Link to="/products" className="btn btn-outline-primary btn-lg px-5 py-3 fw-bold">
                    EXIT TO GRID
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
