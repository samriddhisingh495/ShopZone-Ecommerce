
import { useEffect, useState } from 'react';
import API from '../services/api';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');

      const response = await API.get('/orders/my-orders', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setOrders(response.data.orders || []);
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || 'Orders load nahi hue.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <h2>Loading Orders...</h2>;

  return (
    <div className="cart-container">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <h3>No orders found.</h3>
      ) : (
        orders.map((order) => (
          <div className="cart-item" key={order._id}>
            <h3>Order ID: {order._id}</h3>

            <p>Status: {order.orderStatus}</p>
            <p>Payment: {order.paymentMethod}</p>
            <p>Total: ₹{order.totalAmount}</p>
            <p>Address: {order.shippingAddress}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;

