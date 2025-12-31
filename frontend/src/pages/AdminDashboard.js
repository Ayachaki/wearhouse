import React, { useState, useEffect, useRef, useCallback } from 'react';
import { adminAPI, categoryAPI } from '../services/api';
import ConfirmDialog from '../components/ConfirmDialog';
import Toast from '../components/Toast';
import { getImageUrl } from '../utils/imageUtils';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedTab, setSelectedTab] = useState('orders');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  
  // Search states
  const [searchOrders, setSearchOrders] = useState('');
  const [searchUsers, setSearchUsers] = useState('');
  const [searchProducts, setSearchProducts] = useState('');
  
  // Order edit modal state
  const [editingOrder, setEditingOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  
  // User edit/create modal state
  const [editingUser, setEditingUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);

  // Product edit/create modal state
  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const fileInputRef = useRef(null);
  const [suggestedProductsSearch, setSuggestedProductsSearch] = useState('');

  // Confirmation dialog state
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: null,
  });

  // Toast notification state
  const [toast, setToast] = useState({
    isVisible: false,
    message: '',
    type: 'success',
  });

  const showToast = useCallback((message, type = 'success') => {
    setToast({ isVisible: true, message, type });
  }, []);

  const hideToast = () => {
    setToast({ ...toast, isVisible: false });
  };

  const showConfirm = (title, message, onConfirm) => {
    setConfirmDialog({ isOpen: true, title, message, onConfirm });
  };

  const hideConfirm = () => {
    setConfirmDialog({ isOpen: false, title: '', message: '', onConfirm: null });
  };

  const handleConfirm = () => {
    if (confirmDialog.onConfirm) {
      confirmDialog.onConfirm();
    }
    hideConfirm();
  };

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [ordersRes, usersRes, productsRes, categoriesRes] = await Promise.all([
        adminAPI.getAllOrders(),
        adminAPI.getAllUsers(),
        adminAPI.getAllProducts(),
        categoryAPI.getAll(),
      ]);
      
      // Sort data by createdAt descending (most recent first) when loading
      const sortedOrders = [...(ordersRes.data || [])].sort((a, b) => {
        if (a.createdAt && b.createdAt) {
          const dateA = new Date(a.createdAt);
          const dateB = new Date(b.createdAt);
          return dateB - dateA;
        }
        return b.id - a.id; // Fallback to ID sorting
      });
      
      const sortedUsers = [...(usersRes.data || [])].sort((a, b) => {
        if (a.createdAt && b.createdAt) {
          const dateA = new Date(a.createdAt);
          const dateB = new Date(b.createdAt);
          return dateB - dateA;
        }
        return b.id - a.id; // Fallback to ID sorting
      });
      
      const sortedProducts = [...(productsRes.data || [])].sort((a, b) => {
        if (a.createdAt && b.createdAt) {
          const dateA = new Date(a.createdAt);
          const dateB = new Date(b.createdAt);
          return dateB - dateA;
        }
        return b.id - a.id; // Fallback to ID sorting
      });
      
      setOrders(sortedOrders);
      setUsers(sortedUsers);
      setProducts(sortedProducts);
      setCategories(categoriesRes.data);
    } catch (error) {
      showToast('Error loading dashboard data. Please refresh the page.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDeleteOrder = (orderId) => {
    showConfirm(
      'Delete Order',
      'Are you sure you want to delete this order? This action cannot be undone.',
      async () => {
        try {
          await adminAPI.deleteOrder(orderId);
          showToast('Order deleted successfully', 'success');
          loadData();
        } catch (error) {
          showToast(error.response?.data || 'Failed to delete order', 'error');
        }
      }
    );
  };

  const handleEditOrder = (order) => {
    setEditingOrder({ ...order });
    setShowOrderModal(true);
  };

  const handleSaveOrder = async () => {
    try {
      await adminAPI.updateOrder(editingOrder.id, {
        productId: editingOrder.product?.id,
        quantity: editingOrder.quantity,
        shippingAddress: editingOrder.shippingAddress,
        status: editingOrder.status,
      });
      setShowOrderModal(false);
      setEditingOrder(null);
      showToast('Order updated successfully', 'success');
      loadData();
    } catch (error) {
      showToast(error.response?.data || 'Failed to update order', 'error');
    }
  };

  const handleDeleteUser = (userId) => {
    showConfirm(
      'Delete User',
      'Are you sure you want to delete this user? This action cannot be undone.',
      async () => {
        try {
          await adminAPI.deleteUser(userId);
          showToast('User deleted successfully', 'success');
          loadData();
        } catch (error) {
          showToast(error.response?.data || 'Failed to delete user', 'error');
        }
      }
    );
  };

  const handleEditUser = (user) => {
    setEditingUser({ ...user, password: '' });
    setShowUserModal(true);
  };

  const handleCreateUser = () => {
    setEditingUser({
      username: '',
      password: '',
      email: '',
      fullName: '',
      role: 'USER',
    });
    setShowUserModal(true);
  };

  const handleSaveUser = async () => {
    try {
      if (editingUser.id) {
        await adminAPI.updateUser(editingUser.id, editingUser);
        showToast('User updated successfully', 'success');
      } else {
        await adminAPI.createUser(editingUser);
        showToast('User created successfully', 'success');
      }
      setShowUserModal(false);
      setEditingUser(null);
      loadData();
    } catch (error) {
      showToast(error.response?.data || 'Failed to save user', 'error');
    }
  };

  const handleDeleteProduct = (productId) => {
    showConfirm(
      'Delete Product',
      'Are you sure you want to delete this product? This action cannot be undone.',
      async () => {
        try {
          await adminAPI.deleteProduct(productId);
          showToast('Product deleted successfully', 'success');
          loadData();
        } catch (error) {
          showToast(error.response?.data || 'Failed to delete product', 'error');
        }
      }
    );
  };

  const handleEditProduct = async (product) => {
    try {
      const response = await adminAPI.getProductById(product.id);
      const fullProduct = response.data;
      setEditingProduct({
        ...fullProduct,
        categoryId: fullProduct.category?.id || null,
        suggestedProductIds: fullProduct.suggestedProducts?.map(p => p.id) || [],
      });
      // Set image preview for existing product
      setImagePreview(fullProduct.imageUrl ? getImageUrl(fullProduct.imageUrl) : null);
      setImageFile(null);
      setSuggestedProductsSearch('');
      setShowProductModal(true);
    } catch (error) {
      showToast('Failed to load product details', 'error');
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageFile(null);
    setEditingProduct({ ...editingProduct, imageUrl: '' });
    // Reset file input to allow selecting the same file again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCreateProduct = () => {
    setEditingProduct({
      name: '',
      description: '',
      price: '',
      imageUrl: '',
      type: 'MEN',
      categoryId: null,
      stock: 0,
      suggestedProductIds: [],
    });
    setImagePreview(null);
    setImageFile(null);
    setSuggestedProductsSearch('');
    setShowProductModal(true);
  };

  const handleSaveProduct = async () => {
    try {
      // If new image was selected, upload it first
      let imageUrl = editingProduct.imageUrl;
      if (imageFile) {
        try {
          const response = await adminAPI.uploadImage(imageFile);
          // Handle both JSON string and object responses
          if (typeof response.data === 'string') {
            const parsed = JSON.parse(response.data);
            imageUrl = parsed.url;
          } else {
            imageUrl = response.data.url;
          }
        } catch (error) {
          const errorMessage = error.response?.data?.error || error.message || 'Failed to upload image';
          showToast(errorMessage, 'error');
          console.error('Upload error:', error);
          return;
        }
      }

      const productData = {
        name: editingProduct.name,
        description: editingProduct.description,
        price: parseFloat(editingProduct.price),
        imageUrl: imageUrl,
        type: editingProduct.type,
        categoryId: editingProduct.categoryId,
        stock: parseInt(editingProduct.stock) || 0,
        suggestedProductIds: editingProduct.suggestedProductIds || [],
      };

      if (editingProduct.id) {
        await adminAPI.updateProduct(editingProduct.id, productData);
      } else {
        await adminAPI.createProduct(productData);
      }
      setShowProductModal(false);
      setEditingProduct(null);
      setImagePreview(null);
      setImageFile(null);
      if (editingProduct.id) {
        showToast('Product updated successfully', 'success');
      } else {
        showToast('Product created successfully', 'success');
      }
      loadData();
    } catch (error) {
      showToast(error.response?.data || 'Failed to save product', 'error');
    }
  };

  const filteredOrders = orders
    .filter((order) => {
      const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
      if (!matchesStatus) return false;
      
      if (!searchOrders) return true;
      const searchLower = searchOrders.toLowerCase();
      return (
        order.id.toString().includes(searchLower) ||
        (order.user?.username || '').toLowerCase().includes(searchLower) ||
        (order.customerName || '').toLowerCase().includes(searchLower) ||
        (order.product?.name || '').toLowerCase().includes(searchLower) ||
        order.status.toLowerCase().includes(searchLower) ||
        order.totalPrice.toString().includes(searchLower)
      );
    })
    .sort((a, b) => {
      // Sort by createdAt if available, otherwise by ID (higher ID = more recent)
      if (a.createdAt && b.createdAt) {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        return dateB - dateA; // Most recent first
      }
      // Fallback to ID sorting if createdAt is missing
      return b.id - a.id; // Higher ID first (assuming higher ID = more recent)
    });

  const filteredUsers = users
    .filter((user) => {
      if (!searchUsers) return true;
      const searchLower = searchUsers.toLowerCase();
      return (
        user.id.toString().includes(searchLower) ||
        user.username.toLowerCase().includes(searchLower) ||
        user.fullName.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower) ||
        user.role.toLowerCase().includes(searchLower)
      );
    })
    .sort((a, b) => {
      // Sort by createdAt if available, otherwise by ID (higher ID = more recent)
      if (a.createdAt && b.createdAt) {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        return dateB - dateA; // Most recent first
      }
      // Fallback to ID sorting if createdAt is missing
      return b.id - a.id; // Higher ID first (assuming higher ID = more recent)
    });

  const filteredProducts = products
    .filter((product) => {
      if (!searchProducts) return true;
      const searchLower = searchProducts.toLowerCase();
      return (
        product.id.toString().includes(searchLower) ||
        product.name.toLowerCase().includes(searchLower) ||
        (product.description || '').toLowerCase().includes(searchLower) ||
        product.type.toLowerCase().includes(searchLower) ||
        (product.category?.name || '').toLowerCase().includes(searchLower) ||
        product.price.toString().includes(searchLower) ||
        product.stock.toString().includes(searchLower)
      );
    })
    .sort((a, b) => {
      // Sort by createdAt if available, otherwise by ID (higher ID = more recent)
      if (a.createdAt && b.createdAt) {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        return dateB - dateA; // Most recent first
      }
      // Fallback to ID sorting if createdAt is missing
      return b.id - a.id; // Higher ID first (assuming higher ID = more recent)
    });

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
      </div>

      <div className="dashboard-tabs">
        <button
          className={selectedTab === 'orders' ? 'active' : ''}
          onClick={() => setSelectedTab('orders')}
        >
          Orders ({orders.length})
        </button>
        <button
          className={selectedTab === 'users' ? 'active' : ''}
          onClick={() => setSelectedTab('users')}
        >
          Users ({users.length})
        </button>
        <button
          className={selectedTab === 'products' ? 'active' : ''}
          onClick={() => setSelectedTab('products')}
        >
          Products ({products.length})
        </button>
      </div>

      {selectedTab === 'orders' && (
        <div className="dashboard-content">
          <div className="filter-section">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search orders by ID, user, product, status, price..."
                value={searchOrders}
                onChange={(e) => setSearchOrders(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="filter-select-container">
              <label>Filter by Status:</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">All Orders</option>
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="orders-table">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>User</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Total Price</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="no-data">
                      {searchOrders || statusFilter !== 'ALL' ? 'No orders match your search' : 'No orders found'}
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.user?.username || order.customerName || 'Guest'}</td>
                      <td>{order.product?.name || 'N/A'}</td>
                      <td>{order.quantity}</td>
                      <td>${order.totalPrice}</td>
                      <td>
                        <span className={`status-badge status-${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-edit"
                            onClick={() => handleEditOrder(order)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteOrder(order.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="table-card-view">
            {filteredOrders.length === 0 ? (
              <div className="no-data">{searchOrders || statusFilter !== 'ALL' ? 'No orders match your search' : 'No orders found'}</div>
            ) : (
              filteredOrders.map((order) => (
                <div key={order.id} className="table-card">
                  <div className="table-card-header">
                    <h3 className="table-card-title">Order #{order.id}</h3>
                    <span className={`status-badge status-${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="table-card-body">
                    <div className="table-card-row">
                      <span className="table-card-label">User</span>
                      <span className="table-card-value">{order.user?.username || order.customerName || 'Guest'}</span>
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Product</span>
                      <span className="table-card-value">{order.product?.name || 'N/A'}</span>
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Quantity</span>
                      <span className="table-card-value">{order.quantity}</span>
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Total Price</span>
                      <span className="table-card-value">${order.totalPrice}</span>
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Date</span>
                      <span className="table-card-value">{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="table-card-actions">
                    <button className="btn-edit" onClick={() => handleEditOrder(order)}>
                      Edit
                    </button>
                    <button className="btn-delete" onClick={() => handleDeleteOrder(order.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {selectedTab === 'users' && (
        <div className="dashboard-content">
          <div className="table-header-actions">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search users by ID, username, name, email, role..."
                value={searchUsers}
                onChange={(e) => setSearchUsers(e.target.value)}
                className="search-input"
              />
            </div>
            <button className="btn-create" onClick={handleCreateUser}>
              + Add User
            </button>
          </div>
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="no-data">
                      {searchUsers ? 'No users match your search' : 'No users found'}
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>#{user.id}</td>
                      <td>{user.username}</td>
                      <td>{user.fullName}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`role-badge role-${user.role.toLowerCase()}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-edit"
                            onClick={() => handleEditUser(user)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="table-card-view">
            {filteredUsers.length === 0 ? (
              <div className="no-data">{searchUsers ? 'No users match your search' : 'No users found'}</div>
            ) : (
              filteredUsers.map((user) => (
                <div key={user.id} className="table-card">
                  <div className="table-card-header">
                    <h3 className="table-card-title">User #{user.id}</h3>
                    <span className={`role-badge role-${user.role.toLowerCase()}`}>
                      {user.role}
                    </span>
                  </div>
                  <div className="table-card-body">
                    <div className="table-card-row">
                      <span className="table-card-label">Username</span>
                      <span className="table-card-value">{user.username}</span>
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Full Name</span>
                      <span className="table-card-value">{user.fullName}</span>
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Email</span>
                      <span className="table-card-value">{user.email}</span>
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Joined</span>
                      <span className="table-card-value">{new Date(user.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="table-card-actions">
                    <button className="btn-edit" onClick={() => handleEditUser(user)}>
                      Edit
                    </button>
                    <button className="btn-delete" onClick={() => handleDeleteUser(user.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {selectedTab === 'products' && (
        <div className="dashboard-content">
          <div className="table-header-actions">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search products by ID, name, type, category, price, stock..."
                value={searchProducts}
                onChange={(e) => setSearchProducts(e.target.value)}
                className="search-input"
              />
            </div>
            <button className="btn-create" onClick={handleCreateProduct}>
              + Add Product
            </button>
          </div>
          <div className="products-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="no-data">
                      {searchProducts ? 'No products match your search' : 'No products found'}
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product.id}>
                      <td>#{product.id}</td>
                      <td>
                        <img
                          src={getImageUrl(product.imageUrl)}
                          alt={product.name}
                          className="product-thumbnail-admin"
                        />
                      </td>
                      <td>{product.name}</td>
                      <td>{product.type}</td>
                      <td>{product.category?.name || 'N/A'}</td>
                      <td>${product.price}</td>
                      <td>{product.stock}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-edit"
                            onClick={() => handleEditProduct(product)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteProduct(product.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="table-card-view">
            {filteredProducts.length === 0 ? (
              <div className="no-data">{searchProducts ? 'No products match your search' : 'No products found'}</div>
            ) : (
              filteredProducts.map((product) => (
                <div key={product.id} className="table-card">
                  <div className="table-card-header">
                    <h3 className="table-card-title">Product #{product.id}</h3>
                  </div>
                  <div className="table-card-body">
                    <div className="table-card-row" style={{ justifyContent: 'center', paddingBottom: '1rem' }}>
                      <img
                        src={getImageUrl(product.imageUrl)}
                        alt={product.name}
                        className="product-thumbnail-admin"
                        style={{ width: '120px', height: '120px', margin: '0 auto' }}
                      />
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Name</span>
                      <span className="table-card-value">{product.name}</span>
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Type</span>
                      <span className="table-card-value">{product.type}</span>
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Category</span>
                      <span className="table-card-value">{product.category?.name || 'N/A'}</span>
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Price</span>
                      <span className="table-card-value">${product.price}</span>
                    </div>
                    <div className="table-card-row">
                      <span className="table-card-label">Stock</span>
                      <span className="table-card-value">{product.stock}</span>
                    </div>
                  </div>
                  <div className="table-card-actions">
                    <button className="btn-edit" onClick={() => handleEditProduct(product)}>
                      Edit
                    </button>
                    <button className="btn-delete" onClick={() => handleDeleteProduct(product.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Order Edit Modal */}
      {showOrderModal && editingOrder && (
        <div className="modal-overlay" onClick={() => setShowOrderModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Edit Order</h2>
            <div className="modal-form">
              <div className="form-group">
                <label>Product:</label>
                <select
                  value={editingOrder.product?.id || ''}
                  onChange={(e) => {
                    const product = products.find(p => p.id === parseInt(e.target.value));
                    setEditingOrder({ ...editingOrder, product });
                  }}
                >
                  <option value="">Select Product</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} - ${product.price}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Quantity:</label>
                <input
                  type="number"
                  min="1"
                  value={editingOrder.quantity}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, quantity: parseInt(e.target.value) })
                  }
                />
              </div>
              <div className="form-group">
                <label>Shipping Address:</label>
                <textarea
                  value={editingOrder.shippingAddress || ''}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, shippingAddress: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Status:</label>
                <select
                  value={editingOrder.status}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, status: e.target.value })
                  }
                >
                  <option value="PENDING">PENDING</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>
              <div className="modal-actions">
                <button className="btn-save" onClick={handleSaveOrder}>
                  Save
                </button>
                <button className="btn-cancel" onClick={() => setShowOrderModal(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* User Edit/Create Modal */}
      {showUserModal && editingUser && (
        <div className="modal-overlay" onClick={() => setShowUserModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingUser.id ? 'Edit User' : 'Create User'}</h2>
            <div className="modal-form">
              <div className="form-group">
                <label>Username:</label>
                <input
                  type="text"
                  value={editingUser.username}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, username: e.target.value })
                  }
                  disabled={!!editingUser.id}
                />
              </div>
              <div className="form-group">
                <label>Password:</label>
                <input
                  type="password"
                  value={editingUser.password}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, password: e.target.value })
                  }
                  placeholder={editingUser.id ? "Leave empty to keep current" : "Required"}
                />
              </div>
              <div className="form-group">
                <label>Full Name:</label>
                <input
                  type="text"
                  value={editingUser.fullName}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, fullName: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  value={editingUser.email}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, email: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Role:</label>
                <select
                  value={editingUser.role}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, role: e.target.value })
                  }
                >
                  <option value="USER">USER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>
              <div className="modal-actions">
                <button className="btn-save" onClick={handleSaveUser}>
                  {editingUser.id ? 'Update' : 'Create'}
                </button>
                <button className="btn-cancel" onClick={() => setShowUserModal(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Edit/Create Modal */}
      {showProductModal && editingProduct && (
        <div className="modal-overlay" onClick={() => setShowProductModal(false)}>
          <div className="modal-content modal-content-large" onClick={(e) => e.stopPropagation()}>
            <h2>{editingProduct.id ? 'Edit Product' : 'Create Product'}</h2>
            <div className="modal-form">
              <div className="form-group">
                <label>Name:</label>
                <input
                  type="text"
                  value={editingProduct.name}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Description:</label>
                <textarea
                  value={editingProduct.description}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, description: e.target.value })
                  }
                  rows="3"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Price:</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={editingProduct.price}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, price: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Stock:</label>
                  <input
                    type="number"
                    min="0"
                    value={editingProduct.stock}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, stock: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Product Image:</label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="file-input"
                />
                {imagePreview && (
                  <div className="image-preview-container">
                    <img src={imagePreview} alt="Preview" className="image-preview" />
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="remove-image-btn"
                    >
                      Remove Image
                    </button>
                  </div>
                )}
                {!imagePreview && editingProduct.imageUrl && (
                  <div className="image-preview-container">
                    <img 
                      src={getImageUrl(editingProduct.imageUrl)} 
                      alt="Current" 
                      className="image-preview" 
                    />
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="remove-image-btn"
                    >
                      Remove Image
                    </button>
                  </div>
                )}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Type:</label>
                  <select
                    value={editingProduct.type}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, type: e.target.value })
                    }
                    required
                  >
                    <option value="MEN">MEN</option>
                    <option value="WOMEN">WOMEN</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Category:</label>
                  <select
                    value={editingProduct.categoryId || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, categoryId: e.target.value ? parseInt(e.target.value) : null })
                    }
                  >
                    <option value="">Select Category</option>
                    {categories
                      .filter(c => c.type === editingProduct.type)
                      .map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Suggested Products:</label>
                <div className="suggested-products-select">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={suggestedProductsSearch}
                    onChange={(e) => setSuggestedProductsSearch(e.target.value)}
                    className="suggested-products-search"
                  />
                  <div className="suggested-products-checkboxes">
                    {products
                      .filter(p => {
                        // Exclude current product
                        if (p.id === editingProduct.id) return false;
                        // Filter by search term if provided
                        if (suggestedProductsSearch) {
                          const searchLower = suggestedProductsSearch.toLowerCase();
                          return p.name.toLowerCase().includes(searchLower) ||
                                 (p.description || '').toLowerCase().includes(searchLower) ||
                                 p.type.toLowerCase().includes(searchLower) ||
                                 (p.category?.name || '').toLowerCase().includes(searchLower);
                        }
                        return true;
                      })
                      .map((product) => (
                        <label key={product.id} className="checkbox-label">
                          <input
                            type="checkbox"
                            checked={editingProduct.suggestedProductIds?.includes(product.id) || false}
                            onChange={(e) => {
                              const currentIds = editingProduct.suggestedProductIds || [];
                              if (e.target.checked) {
                                setEditingProduct({
                                  ...editingProduct,
                                  suggestedProductIds: [...currentIds, product.id],
                                });
                              } else {
                                setEditingProduct({
                                  ...editingProduct,
                                  suggestedProductIds: currentIds.filter(id => id !== product.id),
                                });
                              }
                            }}
                          />
                          <span>{product.name} ({product.type})</span>
                        </label>
                      ))}
                  </div>
                </div>
              </div>
              <div className="modal-actions">
                <button className="btn-save" onClick={handleSaveProduct}>
                  {editingProduct.id ? 'Update' : 'Create'}
                </button>
                <button className="btn-cancel" onClick={() => setShowProductModal(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        onClose={hideConfirm}
        onConfirm={handleConfirm}
        title={confirmDialog.title}
        message={confirmDialog.message}
      />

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

export default AdminDashboard;
