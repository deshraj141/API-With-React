import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get('https://fakestoreapi.com/products')
      setProducts(response.data)
    } catch (err) {
      setError('Failed to fetch products. Please try again later.')
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))]
  const filteredProducts = products.filter((product) => {
    const matchesSearch = (product.title || '')
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
    const matchesCategory =
      !categoryFilter || product.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  return (
    <div className="container py-4">
      <PageHeader
        title="Apparel & Goods"
        subtitle="Browse our carefully curated catalog of products."
        icon="🛒"
        kicker="Marketplace"
      />

      <div className="row g-4">
        {loading && (
          <div className="col-12 text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2 text-muted">Loading products...</p>
          </div>
        )}

        {error && (
          <div className="col-12">
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="col-12 mb-5">
              <div className="card p-4">
                <div className="row g-4 align-items-center">
                  <div className="col-md-7">
                    <input
                      type="text"
                      className="form-control border-0 bg-transparent py-3 ps-1 h5 mb-0"
                      placeholder="SCAN FOR PRODUCTS..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{ borderBottom: '2px solid var(--color-border) !important', borderRadius: 0 }}
                    />
                  </div>
                  <div className="col-md-5">
                    <select
                      className="form-select border-0 bg-white bg-opacity-5 p-3 rounded-3"
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                    >
                      <option value="" className="bg-dark">GLOBAL CATEGORY</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat} className="bg-dark">
                          {cat.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="col-12 text-center py-5">
                <div className="h4 text-muted">ZERO RESULTS MATCHED YOUR QUERY</div>
              </div>
            ) : (
              <div className="col-12">
                <div className="row g-4">
                  {filteredProducts.map((product) => (
                    <div key={product.id} className="col-sm-6 col-lg-4 col-xl-3">
                      <Link
                        to={`/products/${product.id}`}
                        className="text-decoration-none"
                      >
                        <div className="card h-100 p-3">
                          <div
                            className="d-flex align-items-center justify-content-center p-4 rounded-4 mb-4"
                            style={{ height: '240px', background: 'white' }}
                          >
                            <img
                              src={product.image}
                              alt={product.title}
                              className="img-fluid"
                              style={{
                                maxHeight: '100%',
                                objectFit: 'contain',
                              }}
                            />
                          </div>
                          <div className="card-body p-2 d-flex flex-column">
                            <div className="badge-cyber mb-3 d-inline-block w-auto" style={{ alignSelf: 'start', fontSize: '0.65rem' }}>{product.category}</div>
                            <h6 className="fw-bold mb-3 text-white" style={{ fontSize: '0.9rem', height: '2.5rem', overflow: 'hidden' }}>
                              {product.title}
                            </h6>
                            <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top border-white border-opacity-5">
                              <span className="h4 fw-bold text-gradient mb-0">${product.price.toFixed(2)}</span>
                              <div className="btn btn-primary btn-sm rounded-3">DETAIL</div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Products
