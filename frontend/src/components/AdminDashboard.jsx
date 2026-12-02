
import { useEffect, useState } from 'react';
import API from '../services/api';

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [productLoading, setProductLoading] = useState(false);

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: '',
    stock: ''
  });

  const [editId, setEditId] = useState(null);

  const getHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem('token')}`
  });

  // FETCH ORDERS
  const fetchOrders = async () => {
    try {
      const response = await API.get('/orders/all', {
        headers: getHeaders()
      });
      setOrders(response.data.orders || []);
    } catch (error) {
      alert(error.response?.data?.message || 'Orders load failed');
    }
  };

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      const response = await API.get('/products');
      setProducts(response.data.products || []);
    } catch (error) {
      alert(error.response?.data?.message || 'Products load failed');
    }
  };

  // UPDATE ORDER STATUS
  const updateStatus = async (orderId, status) => {
    try {
      await API.put(`/orders/${orderId}/status`, {
        orderStatus: status
      }, {
        headers: getHeaders()
      });

      alert('Order status updated!');
      fetchOrders();
    } catch (error) {
      alert(error.response?.data?.message || 'Status update failed');
    }
  };

  // FORM INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // RESET FORM
  const resetForm = () => {
    setForm({
      name: '',
      description: '',
      price: '',
      category: '',
      image: '',
      stock: ''
    });
    setEditId(null);
  };

  // ADD OR UPDATE PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault();
    setProductLoading(true);

    try {
      const productData = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      };

      if (editId) {
        await API.put(`/products/${editId}`, productData, {
          headers: getHeaders()
        });
        alert('Product updated successfully!');
      } else {
        await API.post('/products', productData, {
          headers: getHeaders()
        });
        alert('Product added successfully!');
      }

      resetForm();
      fetchProducts();
    } catch (error) {
      alert(error.response?.data?.message || 'Product operation failed');
    } finally {
      setProductLoading(false);
    }
  };

  // EDIT PRODUCT
  const editProduct = (product) => {
    setForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price ?? '',
      category: product.category || '',
      image: product.image || '',
      stock: product.stock ?? 0
    });

    setEditId(product._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // DELETE PRODUCT
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`, {
        headers: getHeaders()
      });

      alert('Product deleted successfully!');
      fetchProducts();
    } catch (error) {
      alert(error.response?.data?.message || 'Delete failed');
    }
  };

  useEffect(() => {
    const loadDashboard = async () => {
      await Promise.all([fetchOrders(), fetchProducts()]);
      setLoading(false);
    };

    loadDashboard();
  }, []);

  const revenue = orders
    .filter(order => order.orderStatus !== 'Cancelled')
    .reduce((total, order) => total + (Number(order.totalAmount) || 0), 0);

  const pending = orders.filter(
    order => order.orderStatus === 'Pending'
  ).length;

  const delivered = orders.filter(
    order => order.orderStatus === 'Delivered'
  ).length;

  if (loading) return <h2>Loading Dashboard...</h2>;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p className="admin-subtitle">Welcome to ShopZone Admin Panel</p>

      {/* ORDER STATS */}
      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Orders</h3>
          <h2>{orders.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Revenue</h3>
          <h2>₹{revenue.toLocaleString('en-IN')}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending Orders</h3>
          <h2>{pending}</h2>
        </div>

        <div className="stat-card">
          <h3>Delivered Orders</h3>
          <h2>{delivered}</h2>
        </div>
      </div>

      {/* PRODUCT FORM */}
      <div className="admin-orders">
        <h2>{editId ? 'Edit Product' : 'Add New Product'}</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            name="price"
            type="number"
            min="0"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            required
          />

          <input
            name="image"
            placeholder="Image URL (optional)"
            value={form.image}
            onChange={handleChange}
          />

          <input
            name="stock"
            type="number"
            min="0"
            placeholder="Stock"
            value={form.stock}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={productLoading}>
            {productLoading
              ? 'Please Wait...'
              : editId
                ? 'Update Product'
                : 'Add Product'}
          </button>

          {editId && (
            <button type="button" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      {/* PRODUCT LIST */}
      <div className="admin-orders">
        <h2>Manage Products ({products.length})</h2>

        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          products.map(product => (
            <div className="admin-order-card" key={product._id}>
              <h3>{product.name}</h3>
              <p>Category: {product.category}</p>
              <p>Price: ₹{product.price}</p>
              <p>Stock: {product.stock}</p>

              {product.image && (
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100px',
                    height: '100px',
                    objectFit: 'contain'
                  }}
                />
              )}

              <div>
                <button onClick={() => editProduct(product)}>
                  Edit
                </button>

                <button onClick={() => deleteProduct(product._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* EXISTING ORDER MANAGEMENT */}
      <div className="admin-orders">
        <h2>Manage Orders</h2>

        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          orders.map(order => (
            <div className="admin-order-card" key={order._id}>
              <h3>Order #{order._id.slice(-8)}</h3>

              <p>Customer: {order.user?.name || 'Customer'}</p>
              <p>Amount: ₹{order.totalAmount}</p>
              <p>Payment: {order.paymentMethod}</p>
              <p>Status: {order.orderStatus}</p>

              <label>Update Status:</label>

              <select
                value={order.orderStatus}
                onChange={e => updateStatus(order._id, e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
