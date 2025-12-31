import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI, orderAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import Toast from '../components/Toast';
import { getImageUrl } from '../utils/imageUtils';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [suggestedProducts, setSuggestedProducts] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [suggestedSlide, setSuggestedSlide] = useState(0);
  const [latestSlide, setLatestSlide] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [orderLoading, setOrderLoading] = useState(false);
  const [toast, setToast] = useState({
    isVisible: false,
    message: '',
    type: 'success',
  });

  const loadProduct = useCallback(async () => {
    try {
      setLoading(true);
      const response = await productAPI.getById(id);
      setProduct(response.data);
      
      // Load suggested products (only admin-selected ones)
      if (response.data.suggestedProducts && response.data.suggestedProducts.length > 0) {
        setSuggestedProducts(response.data.suggestedProducts);
      } else {
        setSuggestedProducts([]);
      }
      
      // Load latest products separately (excluding current product)
      try {
        const latestResponse = await productAPI.getLatest(8);
        const latest = latestResponse.data.filter(p => p.id !== parseInt(id));
        setLatestProducts(latest);
      } catch (error) {
        // Silently fail - will show empty latest products
        setLatestProducts([]);
      }
    } catch (error) {
      navigate('/');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const calculateTotalPrice = () => {
    if (!product) return 0;
    return (parseFloat(product.price) * quantity).toFixed(2);
  };

  const handleOrder = async (e) => {
    e.preventDefault();

    setOrderLoading(true);

    try {
      await orderAPI.create({
        productId: product.id,
        quantity: parseInt(quantity),
        customerName: customerName,
        phoneNumber: phoneNumber,
        shippingAddress: shippingAddress,
      });
      
      setShowOrderForm(false);
      setOrderPlaced(true);
      setQuantity(1);
      setCustomerName('');
      setPhoneNumber('');
      setShippingAddress('');
      
      // Show success toast
      setToast({
        isVisible: true,
        message: 'Order placed successfully!',
        type: 'success',
      });
    } catch (error) {
      setToast({
        isVisible: true,
        message: error.response?.data || 'Failed to place order',
        type: 'error',
      });
    } finally {
      setOrderLoading(false);
    }
  };

  const hideToast = () => {
    setToast({ ...toast, isVisible: false });
  };

  // Carousel navigation functions
  const PRODUCTS_PER_SLIDE = 4; // Always show 4 products per slide on desktop

  const nextSuggestedSlide = () => {
    const maxSlides = Math.ceil(suggestedProducts.length / PRODUCTS_PER_SLIDE);
    setSuggestedSlide((prev) => (prev + 1) % maxSlides);
  };

  const prevSuggestedSlide = () => {
    const maxSlides = Math.ceil(suggestedProducts.length / PRODUCTS_PER_SLIDE);
    setSuggestedSlide((prev) => (prev - 1 + maxSlides) % maxSlides);
  };

  const nextLatestSlide = () => {
    const maxSlides = Math.ceil(latestProducts.length / PRODUCTS_PER_SLIDE);
    setLatestSlide((prev) => (prev + 1) % maxSlides);
  };

  const prevLatestSlide = () => {
    const maxSlides = Math.ceil(latestProducts.length / PRODUCTS_PER_SLIDE);
    setLatestSlide((prev) => (prev - 1 + maxSlides) % maxSlides);
  };

  if (loading) {
    return <div className="loading">Loading product...</div>;
  }

  if (!product) {
    return <div className="no-product">Product not found</div>;
  }

  return (
    <div className="product-details">
      <div className="product-details-container">
        <div className="product-main">
          <div className="product-image-large">
            <img src={getImageUrl(product.imageUrl)} alt={product.name} />
          </div>
          <div className="product-details-info">
            <h1>{product.name}</h1>
            <p className="product-price-large">${product.price}</p>
            <p className="product-description-large">{product.description}</p>
            <div className="product-meta">
              <span className="product-type">{product.type}</span>
              {product.category && (
                <span className="product-category">{product.category.name}</span>
              )}
              <span className="product-stock">Stock: {product.stock}</span>
            </div>
            
            {!showOrderForm ? (
              <div className="product-actions-large">
                <div className="quantity-selector">
                  <label>Quantity:</label>
                  <div className="quantity-controls">
                    <button
                      type="button"
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={quantity <= 1}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantity}
                      onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                      className="quantity-input"
                    />
                    <button
                      type="button"
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(quantity + 1)}
                      disabled={quantity >= product.stock}
                    >
                      +
                    </button>
                  </div>
                  <div className="total-price-display">
                    <span className="total-label">Total:</span>
                    <span className="total-amount">${calculateTotalPrice()}</span>
                  </div>
                </div>
                <button className="order-button-large" onClick={() => setShowOrderForm(true)}>
                  Order Now
                </button>
              </div>
            ) : (
              <form className="order-form-large" onSubmit={handleOrder}>
                <div className="quantity-selector">
                  <label>Quantity:</label>
                  <div className="quantity-controls">
                    <button
                      type="button"
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={quantity <= 1}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantity}
                      onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                      className="quantity-input"
                    />
                    <button
                      type="button"
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(quantity + 1)}
                      disabled={quantity >= product.stock}
                    >
                      +
                    </button>
                  </div>
                  <div className="total-price-display">
                    <span className="total-label">Total:</span>
                    <span className="total-amount">${calculateTotalPrice()}</span>
                  </div>
                </div>
                <div className="form-group">
                  <label>Full Name:</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number:</label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Shipping Address:</label>
                  <textarea
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Enter your shipping address"
                    required
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" className="order-button-large" disabled={orderLoading}>
                    {orderLoading ? 'Placing Order...' : 'Confirm Order'}
                  </button>
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => setShowOrderForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Show suggested products only after order is placed and if they exist */}
        {orderPlaced && suggestedProducts.length > 0 && (
          <div className="suggested-products">
            <h2>You May Also Like</h2>
            <div className="product-carousel-container">
              {suggestedProducts.length > 4 && (
                <>
                  <button className="carousel-button prev" onClick={prevSuggestedSlide} aria-label="Previous">
                    ‹
                  </button>
                  <button className="carousel-button next" onClick={nextSuggestedSlide} aria-label="Next">
                    ›
                  </button>
                </>
              )}
              <div className="carousel-wrapper">
                <div
                  className="carousel-track"
                  style={{ transform: `translateX(-${suggestedSlide * 100}%)` }}
                >
                  {Array.from({ length: Math.ceil(suggestedProducts.length / 4) }).map((_, slideIndex) => (
                    <div key={slideIndex} className="carousel-slide">
                      <div className="suggested-products-grid">
                        {suggestedProducts
                          .slice(slideIndex * 4, slideIndex * 4 + 4)
                          .map((suggestedProduct) => (
                            <ProductCard
                              key={suggestedProduct.id}
                              product={suggestedProduct}
                            />
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {suggestedProducts.length > 4 && (
                <div className="carousel-dots">
                  {Array.from({ length: Math.ceil(suggestedProducts.length / 4) }).map((_, index) => (
                    <button
                      key={index}
                      className={`dot ${index === suggestedSlide ? 'active' : ''}`}
                      onClick={() => setSuggestedSlide(index)}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Always show latest products below */}
        {latestProducts.length > 0 && (
          <div className="latest-products">
            <h2>Latest Products</h2>
            <div className="product-carousel-container">
              {latestProducts.length > 4 && (
                <>
                  <button className="carousel-button prev" onClick={prevLatestSlide} aria-label="Previous">
                    ‹
                  </button>
                  <button className="carousel-button next" onClick={nextLatestSlide} aria-label="Next">
                    ›
                  </button>
                </>
              )}
              <div className="carousel-wrapper">
                <div
                  className="carousel-track"
                  style={{ transform: `translateX(-${latestSlide * 100}%)` }}
                >
                  {Array.from({ length: Math.ceil(latestProducts.length / 4) }).map((_, slideIndex) => (
                    <div key={slideIndex} className="carousel-slide">
                      <div className="suggested-products-grid">
                        {latestProducts
                          .slice(slideIndex * 4, slideIndex * 4 + 4)
                          .map((latestProduct) => (
                            <ProductCard
                              key={latestProduct.id}
                              product={latestProduct}
                            />
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {latestProducts.length > 4 && (
                <div className="carousel-dots">
                  {Array.from({ length: Math.ceil(latestProducts.length / 4) }).map((_, index) => (
                    <button
                      key={index}
                      className={`dot ${index === latestSlide ? 'active' : ''}`}
                      onClick={() => setLatestSlide(index)}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {/* Toast Notification */}
      <Toast
        isVisible={toast.isVisible}
        message={toast.message}
        type={toast.type}
        onClose={hideToast}
      />
    </div>
  );
};

export default ProductDetails;
