
import './App.css'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'

import Products from './components/Products'
import ProductDetails from './components/ProductDetails'
import Login from './components/Login'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import MyOrders from './components/MyOrders'
import AdminDashboard from './components/AdminDashboard'

function Home() {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ShopZone</h1>
          <p>
            Discover amazing products at the best prices.
            Start your shopping journey today!
          </p>
          <button onClick={scrollToProducts}>Shop Now</button>
        </div>
      </section>

      <section id="products">
        <Products />
      </section>
    </>
  )
}

// PROTECTED ADMIN ROUTE
function ProtectedAdminRoute() {
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  try {
    const payload = token.split('.')[1]
    const decoded = JSON.parse(atob(payload))

    if (decoded.role !== 'admin') {
      return <Navigate to="/" replace />
    }

    if (decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem('token')
      return <Navigate to="/login" replace />
    }

    return <AdminDashboard />

  } catch (error) {
    return <Navigate to="/login" replace />
  }
}

function App() {
  const handleLogout = () => {
    localStorage.removeItem('token')
    alert('Logout Successful!')
    window.location.href = '/login'
  }

  return (
    <BrowserRouter>
      <nav className="navbar">
        <h2 className="logo">ShopZone</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/#products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/login">Login</Link>
          <Link to="/admin">Admin</Link>

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<MyOrders />} />

        <Route
          path="/admin"
          element={<ProtectedAdminRoute />}
        />

        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>

      <footer className="footer">
        <h3>ShopZone</h3>
        <p>© 2026 ShopZone. All Rights Reserved.</p>
      </footer>
    </BrowserRouter>
  )
}

export default App
