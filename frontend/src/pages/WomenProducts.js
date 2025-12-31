import React, { useState, useEffect } from 'react';
import { productAPI, categoryAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Products.css';

const WomenProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [productsRes, categoriesRes] = await Promise.all([
        productAPI.getByType('WOMEN'),
        categoryAPI.getByType('WOMEN'),
      ]);
      setProducts(productsRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      // Error handled silently - will show "No products found" if empty
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryFilter = async (categoryId) => {
    if (categoryId === selectedCategory) {
      setSelectedCategory(null);
      loadData();
      return;
    }
    setSelectedCategory(categoryId);
    try {
      const response = await productAPI.getByCategory(categoryId);
      setProducts(response.data);
    } catch (error) {
      // Error handled silently - will show "No products found" if empty
    }
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Women's Collection</h1>
        <p>Discover our latest women's fashion</p>
      </div>

      <div className="products-container">
        <div className="categories-sidebar">
          <h3>Categories</h3>
          <button
            className={selectedCategory === null ? 'active' : ''}
            onClick={() => {
              setSelectedCategory(null);
              loadData();
            }}
          >
            All Products
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              className={selectedCategory === category.id ? 'active' : ''}
              onClick={() => handleCategoryFilter(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {products.length === 0 ? (
            <p className="no-products">No products found</p>
          ) : (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default WomenProducts;

