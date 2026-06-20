function ProductCard({
  product,
  cart,
  setCart,
  wishlist,
  setWishlist,
}) {
  const addToWishlist = () => {
    const exists = wishlist.find(
      (item) => item.id === product.id
    );

    if (!exists) {
      setWishlist([...wishlist, product]);
    }
  };

  const addToCart = () => {
    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: (item.quantity || 1) + 1,
            }
          : item
      );

      setCart(updatedCart);
    } else {
      setCart([...cart, product]);
    }
  };

  return (
    <div
      style={{
        border: "1px solid gray",
        borderRadius: "10px",
        padding: "20px",
        textAlign: "center",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <h3>{product.name}</h3>

      <p>₹{product.price}</p>

      <p>⭐ {product.rating}</p>

      <p>
        <strong>Review:</strong> {product.review}
      </p>

      <button onClick={addToCart}>
        Add to Cart
      </button>

      <br />
      <br />

      <button onClick={addToWishlist}>
        ❤️ Wishlist
      </button>
    </div>
  );
}

export default ProductCard;