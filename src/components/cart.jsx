import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

function Cart() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("Cart")) || [];
  });

  useEffect(() => {
    localStorage.setItem("Cart", JSON.stringify(cart));
  }, [cart]);

  function increase(id) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function decrease(id) {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeProduct(id) {
    setCart((previousCart) => previousCart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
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
            shopping_cart
          </span>
          <h2>Your Cart is Empty!</h2>
          <button onClick={() => navigate("/")}>Shop Now</button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-card" key={item.id}>
                <img src={item.img} alt={item.name} />
                <h3>{item.name}</h3>
                <p className="cart-price">
                  Price: ₹{Number(item.price).toLocaleString("en-IN")}
                </p>

                <div className="quantity">
                  <button
                    className="quantity-btn minus-btn"
                    onClick={() => decrease(item.id)}
                    decrease={`Decrease ${item.name} quantity`}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="quantity-btn plus-btn"
                    onClick={() => increase(item.id)}
                    increase={`Increase ${item.name} quantity`}
                  >
                    +
                  </button>
                </div>

                <p className="subtotal">
                  Subtotal: ₹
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

          <div className="cart-summary">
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

export default Cart;
