import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cartItems, removeFromCart, clearCart, addToCart, decreaseQuantity } =
    useContext(CartContext);

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const increaseQty = (item) => addToCart(item);
  const decreaseQty = (id) => decreaseQuantity(id);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

const placeOrder = () => {
  if (!user) {
    toast.error("Please login first");
    return;
  }

  toast.success("🎉 Order placed successfully!");
  clearCart();
};

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="container" style={{ maxWidth: "800px" }}>
        <div className="card shadow p-4">
          <h3 className="text-center mb-4">🛒 Shopping Cart</h3>

          {cartItems.length === 0 ? (
            <div className="text-center py-5">
              <h5>Your cart is empty</h5>
              <p className="text-muted">
                Add some books to continue shopping 📚
              </p>
            </div>
          ) : (
            <>
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="d-flex justify-content-between align-items-center border rounded p-3 mb-3"
                >
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      style={{
                        width: "70px",
                        height: "90px",
                        objectFit: "cover",
                        borderRadius: "5px",
                      }}
                    />
                    <div>
                      <h5 className="mb-1">{item.title}</h5>
                      <p className="text-muted mb-1">₹{item.price}</p>

                      <div className="d-flex align-items-center">
                        <button
                          className="btn btn-outline-secondary btn-sm me-2"
                          onClick={() => decreaseQty(item._id)}
                        >
                          −
                        </button>
                        <span className="fw-bold">{item.quantity}</span>
                        <button
                          className="btn btn-outline-secondary btn-sm ms-2"
                          onClick={() => increaseQty(item)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    className="btn btn-outline-danger"
                    onClick={() => removeFromCart(item._id)}
                  >
                    🗑
                  </button>
                </div>
              ))}

              <div className="text-end mt-4">
                <h4>Total: ₹{totalPrice}</h4>
                <button
                  className="btn btn-success mt-2 px-4"
                  onClick={placeOrder}
                  disabled={loading}
                >
                  {loading ? "Placing Order..." : "Checkout"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Cart;
