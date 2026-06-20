import { Link } from "react-router-dom";

function Header({ cart }) {
  return (
    <nav
      style={{
        padding: "20px",
        borderBottom: "1px solid gray",
        textAlign: "center",
      }}
>
      <h2>E-Commerce Store</h2>

      <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "10px",
      }}
    ></div>

      <Link to="/">Home</Link> |{" "}
      <Link to="/products">Products</Link> |{" "}
      <Link to="/cart">
        Cart ({cart.length})
      </Link>{" "}
      |{" "}
      <Link to="/wishlist">
        Wishlist
      </Link>
    </nav>
  );
}

export default Header;