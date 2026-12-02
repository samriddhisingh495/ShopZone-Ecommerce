
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await API.get(`/products/${id}`);
        setProduct(response.data.product || response.data);
      } catch (err) {
        console.log(err);
        setError('Product load nahi ho paaya.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // ADD TO CART
  const handleAddToCart = async () => {
    try {
      setAdding(true);

      const token = localStorage.getItem('token');

      if (!token) {
        alert('Please login first!');
        return;
      }

      await API.post(
        '/cart',
        {
          productId: id,
          quantity: 1
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert('Product added to cart successfully!');
    } catch (err) {
      console.log(err);
      alert(
        err.response?.data?.message || 'Unable to add product to cart.'
      );
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;
  if (!product) return <h2>Product not found</h2>;

  const imagePath = product.image?.startsWith('http')
    ? product.image
    : `/${product.image?.replace(/^\/+/, '')}`;

  return (
    <div className="product-details">

      <img
        src={imagePath}
        alt={product.name}
        className="details-image"
        onError={(e) => {
          e.currentTarget.src = '/samsung.jpg';
        }}
      />

      <div>
        <h1>{product.name}</h1>

        <p>{product.description}</p>

        <h2>₹{product.price}</h2>

        <p>Stock: {product.stock}</p>

        <button
          onClick={handleAddToCart}
          disabled={adding}
        >
          {adding ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>

    </div>
  );
}

export default ProductDetails;
