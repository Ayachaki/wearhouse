import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../services/api';
import AuthContext from '../context/AuthContext';
import { getImageUrl } from '../utils/imageUtils';
import './MyOrders.css';

const MyOrders = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadData();
    } else {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    const handleOrderUpdate = () => {
      if (user) {
        loadData();
      }
    };
    
    window.addEventListener('orderUpdated', handleOrderUpdate);
    return () => window.removeEventListener('orderUpdated', handleOrderUpdate);
  }, [user]);

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getMyOrders();
      setOrders(response.data);
    } catch (error) {
      // Error handled silently - will show empty state
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading your orders...</div>;
  }

  if (!user) {
    return (
      <div className="my-orders">
        <div className="orders-header">
          <h1>My Orders</h1>
          <p>View all your order history</p>
        </div>
        <div className="orders-container">
          <div className="no-orders">
            <p>Please sign in to view your orders.</p>
            <Link to="/signin">Sign In</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="my-orders">
      <div className="orders-header">
        <h1>My Orders</h1>
        <p>View all your order history</p>
      </div>

      <div className="orders-container">
        {orders.length === 0 ? (
          <div className="no-orders">
            <p>You haven't placed any orders yet.</p>
            <Link to="/men">Start Shopping</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div>
                    <h3>Order #{order.id}</h3>
                    <p className="order-date">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <span className={`status-badge status-${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>

                <div className="order-details">
                  <div className="order-product">
                    <img
                      src={getImageUrl(order.product?.imageUrl)}
                      alt={order.product?.name}
                      className="product-thumbnail"
                    />
                    <div className="product-info">
                      <h4>{order.product?.name}</h4>
                      <p>{order.product?.description}</p>
                    </div>
                  </div>

                  <div className="order-summary">
                    <div className="summary-item">
                      <span>Quantity:</span>
                      <span>{order.quantity}</span>
                    </div>
                    <div className="summary-item">
                      <span>Total Price:</span>
                      <span className="price">${order.totalPrice}</span>
                    </div>
                    <div className="summary-item">
                      <span>Payment Method:</span>
                      <span>{order.paymentMethod}</span>
                    </div>
                    {order.shippingAddress && (
                      <div className="summary-item">
                        <span>Shipping Address:</span>
                        <span>{order.shippingAddress}</span>
                      </div>
                    )}
                    {order.customerName && (
                      <div className="summary-item">
                        <span>Customer Name:</span>
                        <span>{order.customerName}</span>
                      </div>
                    )}
                    {order.phoneNumber && (
                      <div className="summary-item">
                        <span>Phone Number:</span>
                        <span>{order.phoneNumber}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
