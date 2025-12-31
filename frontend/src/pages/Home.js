import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiDollarSign, FiTruck, FiAward } from 'react-icons/fi';
import { productAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const [latestProducts, setLatestProducts] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLatestProducts();
  }, []);

  const loadLatestProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getLatest(8);
      setLatestProducts(response.data);
    } catch (error) {
      // Error handled silently - carousel will be hidden if no products
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(latestProducts.length / 4));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(latestProducts.length / 4)) % Math.ceil(latestProducts.length / 4));
  };

  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1>WearHouse</h1>
          <p>Your Fashion Destination</p>
          <div className="hero-buttons">
            <Link to="/men" className="hero-button">
              Men's Collection
            </Link>
            <Link to="/women" className="hero-button">
              Women's Collection
            </Link>
          </div>
        </div>
      </div>

      {!loading && latestProducts.length > 0 && (
        <div className="latest-products-section">
          <div className="container">
            <h2>Latest Products</h2>
            <div className="carousel-container">
              <button className="carousel-button prev" onClick={prevSlide} aria-label="Previous">
                ‹
              </button>
              <div className="carousel-wrapper">
                <div
                  className="carousel-track"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {Array.from({ length: Math.ceil(latestProducts.length / 4) }).map((_, slideIndex) => (
                    <div key={slideIndex} className="carousel-slide">
                      <div className="products-grid">
                        {latestProducts
                          .slice(slideIndex * 4, slideIndex * 4 + 4)
                          .map((product) => (
                            <ProductCard key={product.id} product={product} />
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button className="carousel-button next" onClick={nextSlide} aria-label="Next">
                ›
              </button>
            </div>
            <div className="carousel-dots">
              {Array.from({ length: Math.ceil(latestProducts.length / 4) }).map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="features-section">
        <div className="container">
          <h2>Why Choose WearHouse</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <FiPackage />
              </div>
              <h3>Wide Selection</h3>
              <p>Browse through our extensive collection of trendy clothing</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FiDollarSign />
              </div>
              <h3>Best Prices</h3>
              <p>Affordable fashion without compromising on quality</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FiTruck />
              </div>
              <h3>Easy Ordering</h3>
              <p>Simple COD (Cash on Delivery) ordering process</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FiAward />
              </div>
              <h3>Quality Assured</h3>
              <p>Premium quality products for every occasion</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
