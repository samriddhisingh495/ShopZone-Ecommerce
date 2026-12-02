
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

function Checkout() {
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleOrder = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem('token');

      const response = await API.post('/orders', {
        shippingAddress,
        paymentMethod
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      alert(response.data.message || 'Order placed successfully!');
      navigate('/');

    } catch (error) {
      alert(error.response?.data?.message || 'Order placement failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-container">
      <h1>Checkout</h1>

      <form onSubmit={handleOrder}>
        <h3>Shipping Address</h3>

        <textarea
          placeholder="Enter your full address"
          value={shippingAddress}
          onChange={(e) => setShippingAddress(e.target.value)}
          required
        />

        <h3>Payment Method</h3>

        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="COD">Cash on Delivery</option>
          <option value="Online">Online Payment</option>
        </select>

        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
}

export default Checkout;
