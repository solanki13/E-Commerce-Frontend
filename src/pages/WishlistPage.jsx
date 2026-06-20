import Header from "../components/Header";
import Footer from "../components/Footer";

function WishlistPage({ wishlist }) {
  return (
    <div>
      <Header cart={[]} />

      <h1>Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        wishlist.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              margin: "10px",
            }}
          >
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>
        ))
      )}

      <Footer />
    </div>
  );
}

export default WishlistPage;