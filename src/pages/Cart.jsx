import { useDispatch, useSelector } from "react-redux";
import { increaseQty, decreaseQty, clearCart } from "../redux/cartSlice";
import { placeOrder } from "../redux/orderSlice";
import { useNavigate } from "react-router-dom";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // get cart items
  const cartItems = useSelector((state) => state.cart.items);

  // place order handler
  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return;

    dispatch(placeOrder(cartItems));
    dispatch(clearCart());
    navigate("/orders");
  };

  // empty cart UI
  if (cartItems.length === 0) {
    return <h2 className="cart-empty">Your cart is empty</h2>;
  }

  return (
    <div className="cart">
      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.title} />

          <div>
            <h4>{item.title}</h4>
            <p>₹{item.price}</p>

            {/* Quantity buttons */}
            <div className="qty-box">
              <button onClick={() => dispatch(decreaseQty(item.id))}>
                −
              </button>
              <span>{item.qty}</span>
              <button onClick={() => dispatch(increaseQty(item.id))}>
                +
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Place Order Button */}
      <button className="checkout-btn" onClick={handlePlaceOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Cart;
