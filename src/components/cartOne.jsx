import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css"

function Cartone() {
  const navigate = useNavigate();

  const [cart, setcart] = useState(() => {
    return JSON.parse(localStorage.getItem("Cart")) || [];
  });

  useEffect(() => {
    localStorage.setItem("Cart", JSON.stringify(cart));
  }, [cart]);

  function increase(id) {
    setcart((previousCart) =>
      previousCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function decrease(id) {
    setcart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeProduct(id) {
    setcart((previousCart) => previousCart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setcart([]);
  }

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );
  
  return (
    <div className="cart">
      <h1>My Cart</h1>

      <button className="continue-btn" onClick={() => navigate("/")}>
        Continue Shopping
      </button>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <span className="material-symbols-outlined empty-cart-icon">
            Shopping Cart
          </span>
          <h2>Your Cart is Empty !!</h2>
          <button onClick={() => navigate("/")}>Shop Now</button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-card" key={item.id}>
                <img src={item.image} />
                <h3>{item.title}</h3>
                <p className="cart-price">
                  Price: ₹{Number(item.price).toLocaleString("en-IN")}
                </p>
                <div className="quantity">
                  <button
                    className="quantity-btn minus-btn"
                    onClick={() => decrease(item.id)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="quantity-btn plus-btn"
                    onClick={() => increase(item.id)}
                  >
                    +
                  </button>
                </div>

                <p className="subtotal">
                  Total Amount :₹{" "}
                  {(Number(item.price) * item.quantity).toLocaleString("en-IN")}
                </p>

                <button
                  className="remove-btn"
                  onClick={() => removeProduct(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="cart-summory">
            <h2>Total Amount: ₹{total.toLocaleString("en-IN")}</h2>

            <button className="clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cartone;
