
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem('token');

      const response = await API.get('/cart', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setCart(response.data.cart?.items || []);
    } catch (error) {
      console.log(error);
      alert('Cart load nahi ho paaya.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // REMOVE PRODUCT
  const handleRemove = async (productId) => {
    try {
      const token = localStorage.getItem('token');

      await API.delete('/cart/remove', {
        headers: {
          Authorization: `Bearer ${token}`
        },
        data: { productId }
      });

      alert('Product removed successfully!');
      fetchCart();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || 'Product remove nahi hua.');
    }
  };

  if (loading) return <h2>Loading Cart...</h2>;

  // GRAND TOTAL
  const grandTotal = cart.reduce(
    (total, item) =>
      total + (item.product?.price || 0) * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h1>My Shopping Cart</h1>

      {cart.length === 0 ? (
        <h3>Your cart is empty.</h3>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.product?._id}>
              <h3>{item.product?.name}</h3>

              <p>Price: ₹{item.product?.price}</p>
              <p>Quantity: {item.quantity}</p>

              <h4>
                Total: ₹{item.product?.price * item.quantity}
              </h4>

              <button
                onClick={() => handleRemove(item.product?._id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h2>Grand Total: ₹{grandTotal}</h2>

          <button onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
