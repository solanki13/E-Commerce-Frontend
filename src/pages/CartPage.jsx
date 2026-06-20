import Header from "../components/Header";
import Checkout from "../components/Checkout";
import Footer from "../components/Footer";

function CartPage({ cart, setCart }) {
  const removeItem = (indexToRemove) => {
    const updatedCart = cart.filter(
      (_, index) => index !== indexToRemove
    );

    setCart(updatedCart);
  };

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );

    setCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id && item.quantity > 1
        ? {
            ...item,
            quantity: item.quantity - 1,
          }
        : item
    );

    setCart(updatedCart);
  };

  const total = cart.reduce(
  (sum, item) =>
    sum + item.price * (item.quantity || 1),
  0
);

  const tax = total * 0.18;
  const shipping = total > 0 ? 99 : 0;
  const finalTotal = total + tax + shipping;

  return (
    <div>
      <Header cart={cart} />

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={index}
              style={{
                border: "1px solid gray",
                padding: "10px",
                margin: "10px",
              }}
            >
              <h3>{item.name}</h3>

              <p>₹{item.price}</p>

              <p>Quantity: {item.quantity || 1}</p>

              <button
                onClick={() =>
                  decreaseQuantity(item.id)
                }
              >
                -
              </button>

              <button
                onClick={() =>
                  increaseQuantity(item.id)
                }
              >
                +
              </button>

              <button
                onClick={() =>
                  removeItem(index)
                }
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Subtotal: ₹{total}</h3>
          <h3>Tax (18%): ₹{tax.toFixed(2)}</h3>
          <h3>Shipping: ₹{shipping}</h3>
          <h2>Total: ₹{finalTotal.toFixed(2)}</h2>

          <Checkout />
        </>
      )}
      <Footer />
    </div>
  );
}

export default CartPage;