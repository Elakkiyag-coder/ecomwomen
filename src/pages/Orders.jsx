
import { useSelector } from "react-redux";

function Orders() {
  const orders = useSelector((state) => state.orders.orders);

  if (orders.length === 0) {
    return <h2 className="orders-empty">No orders yet</h2>;
  }

  return (
    <div className="orders">
      <h2>My Orders</h2>

      {orders.map((order) => (
        <div key={order.id} className="order-card">
          <p className="order-date">Order Date: {order.date}</p>
          <p className="order-status">{order.status}</p>

          {order.items.map((item) => (
            <div key={item.id} className="order-item">
              <img src={item.image} alt={item.title} />
              <div>
                <h4>{item.title}</h4>
                <p>₹{item.price}</p>
                <p>Qty: {item.qty}</p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Orders;
