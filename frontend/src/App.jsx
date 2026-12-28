import "./App.css";
import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

const API = "http://localhost:5000/api";

function getToken() {
  return localStorage.getItem("token");
}

function Header() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/";
  }

  return (
    <header className="header">
      <Link to="/" className="logo">ShopEase.</Link>
      <nav>
        <Link to="/">Home</Link>
        {getToken() && <Link to="/cart">Cart</Link>}
        {user ? (
          <>
            <span className="welcome">Hi, {user.name}</span>
            <button className="nav-button" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => alert("Unable to load products"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero">
        <p className="eyebrow">WELCOME TO SHOPEASE</p>
        <h1>Find Your Everyday<br />Essentials.</h1>
        <p>Discover quality products at prices you'll love.</p>
        <a href="#products" className="hero-button">Explore Products</a>
      </section>

      <main className="container" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Featured Products</h2>
          </div>
          <span>{products.length} Products</span>
        </div>

        {loading ? (
          <p className="message">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="message">No products available.</p>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card" key={product._id}>
                <Link to={`/product/${product._id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>
                <div className="product-info">
                  <span className="category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <div className="product-bottom">
                    <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                    <Link to={`/product/${product._id}`} className="view-button">
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API}/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then(setProduct)
      .catch(() => alert("Unable to load product"));
  }, [id]);

  async function addToCart() {
    if (!getToken()) {
      alert("Please log in to add products to your cart.");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(`${API}/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify({ productId: product._id })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      alert("Product added to cart!");
      navigate("/cart");
    } catch (error) {
      alert(error.message || "Unable to add product");
    }
  }

  if (!product) return <p className="message">Loading product...</p>;

  return (
    <main className="container details-page">
      <Link to="/" className="back-link">← Back to Products</Link>
      <div className="details-card">
        <img src={product.image} alt={product.name} />
        <div className="details-info">
          <span className="category">{product.category}</span>
          <h1>{product.name}</h1>
          <h2>₹{product.price.toLocaleString("en-IN")}</h2>
          <p>{product.description}</p>
          <p className="stock">Available Stock: {product.stock}</p>
          <button
            className="primary-button"
            onClick={addToCart}
            disabled={product.stock < 1}
          >
            {product.stock < 1 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </main>
  );
}

function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);

  async function loadCart() {
    try {
      const response = await fetch(`${API}/cart`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setCart(data);
    } catch (error) {
      alert(error.message || "Unable to load cart");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCart();
  }, []);

  async function updateItem(productId, quantity) {
    try {
      const response = await fetch(`${API}/cart/${productId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify({ quantity })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setCart(data);
    } catch (error) {
      alert(error.message);
    }
  }

  async function removeItem(productId) {
    try {
      const response = await fetch(`${API}/cart/${productId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setCart(data);
    } catch (error) {
      alert(error.message);
    }
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity, 0
  );

  if (loading) return <p className="message">Loading cart...</p>;

  return (
    <main className="container page">
      <h1>Your Shopping Cart</h1>
      {cart.items.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <Link to="/" className="primary-button">Continue Shopping</Link>
        </div>
      ) : (
        <>
          {cart.items.map((item) => (
            <div className="cart-item" key={item.product._id}>
              <img src={item.product.image} alt={item.product.name} />
              <div className="cart-item-info">
                <h3>{item.product.name}</h3>
                <p>₹{item.product.price.toLocaleString("en-IN")}</p>
                <div className="quantity">
                  <button
                    onClick={() => item.quantity > 1
                      ? updateItem(item.product._id, item.quantity - 1)
                      : removeItem(item.product._id)}
                  >−</button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateItem(item.product._id, item.quantity + 1)}
                    disabled={item.quantity >= item.product.stock}
                  >+</button>
                </div>
                <button
                  className="remove-button"
                  onClick={() => removeItem(item.product._id)}
                >Remove</button>
              </div>
              <strong>₹{(item.product.price * item.quantity).toLocaleString("en-IN")}</strong>
            </div>
          ))}

          <div className="cart-total">
            <h2>Total: ₹{total.toLocaleString("en-IN")}</h2>
            <Link to="/checkout" className="primary-button">Proceed to Checkout</Link>
          </div>
        </>
      )}
    </main>
  );
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      alert("Login successful!");
      navigate("/");
      window.location.reload();
    } catch (error) {
      alert(error.message || "Login failed");
    }
  }

  return (
    <AuthLayout title="Welcome Back" subtitle="Log in to continue shopping.">
      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input type="email" placeholder="Enter your email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <label>Password</label>
        <input type="password" placeholder="Enter your password" value={password}
          onChange={(e) => setPassword(e.target.value)} required />
        <button className="primary-button full-button">Login</button>
      </form>
      <p className="auth-switch">New here? <Link to="/register">Create an account</Link></p>
    </AuthLayout>
  );
}

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleRegister(e) {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      alert("Registration successful! Please log in.");
      navigate("/login");
    } catch (error) {
      alert(error.message || "Registration failed");
    }
  }

  return (
    <AuthLayout title="Create Account" subtitle="Join ShopEase and start exploring.">
      <form onSubmit={handleRegister}>
        <label>Full Name</label>
        <input placeholder="Enter your name" value={name}
          onChange={(e) => setName(e.target.value)} required />
        <label>Email</label>
        <input type="email" placeholder="Enter your email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <label>Password</label>
        <input type="password" placeholder="At least 6 characters" value={password}
          onChange={(e) => setPassword(e.target.value)} minLength={6} required />
        <button className="primary-button full-button">Register</button>
      </form>
      <p className="auth-switch">Already registered? <Link to="/login">Login</Link></p>
    </AuthLayout>
  );
}

function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <Link to="/" className="logo">ShopEase.</Link>
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {children}
      </div>
    </main>
  );
}

function Checkout() {
  const [cart, setCart] = useState({ items: [] });
  const [placed, setPlaced] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API}/cart`, {
      headers: { Authorization: `Bearer ${getToken()}` }
    })
      .then((res) => res.json())
      .then(setCart)
      .catch(() => alert("Unable to load checkout"));
  }, []);

  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity, 0
  );

  async function placeOrder() {
    try {
      for (const item of cart.items) {
        const response = await fetch(`${API}/cart/${item.product._id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${getToken()}` }
        });
        if (!response.ok) throw new Error("Could not clear the cart");
      }
      setPlaced(true);
    } catch (error) {
      alert(error.message);
    }
  }

  if (placed) {
    return (
      <main className="auth-page">
        <div className="auth-card success-card">
          <h1>Order Placed!</h1>
          <p>Thank you for shopping with ShopEase.</p>
          <p>Your demo order has been confirmed. No payment was collected.</p>
          <button className="primary-button full-button"
            onClick={() => navigate("/")}>Continue Shopping</button>
        </div>
      </main>
    );
  }

  return (
    <main className="container page checkout-page">
      <h1>Checkout</h1>
      {cart.items.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/" className="primary-button">Shop Now</Link>
        </div>
      ) : (
        <div className="checkout-card">
          <h2>Order Summary</h2>
          {cart.items.map((item) => (
            <div className="summary-row" key={item.product._id}>
              <span>{item.product.name} × {item.quantity}</span>
              <strong>₹{(item.product.price * item.quantity).toLocaleString("en-IN")}</strong>
            </div>
          ))}
          <div className="summary-total">
            <span>Total Amount</span>
            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>
          <p className="demo-note">Demo checkout only. No online payment is required.</p>
          <button className="primary-button full-button" onClick={placeOrder}>
            Place Order
          </button>
        </div>
      )}
    </main>
  );
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={getToken() ? <Cart /> : <Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={getToken() ? <Checkout /> : <Login />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <footer className="footer">
        <p>© 2026 ShopEase. Mini E-Commerce Project.</p>
      </footer>
    </>
  );
}

export default App;
