import { useState } from "react";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

function ProductList({
  cart,
  setCart,
  wishlist,
  setWishlist,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("");

  const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2999,
    category: "Electronics",
    quantity: 1,
    rating: 4.5,
    review: "Excellent sound quality!",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 4999,
    category: "Electronics",
    quantity: 1,
    rating: 4.3,
    review: "Very comfortable and stylish.",
  },
  {
    id: 3,
    name: "T-Shirt",
    price: 999,
    category: "Fashion",
    quantity: 1,
    rating: 4.0,
    review: "Good quality fabric.",
  },
  {
    id: 4,
    name: "Shoes",
    price: 2499,
    category: "Fashion",
    quantity: 1,
    rating: 4.7,
    review: "Worth the price and very durable.",
  },
];
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sortOrder === "lowToHigh") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortOrder === "highToLow") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

 return (
  <div
    style={{
      display: "flex",
    }}
  >
    <Sidebar />

    <div
      style={{
        flex: 1,
        padding: "20px",
      }}
    >
      <Header cart={cart} />

      <h1>Products</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "20px",
        }}
      ></div>

      <input
        type="text"
        placeholder="Search Products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
      </select>

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="">Sort By</option>
        <option value="lowToHigh">
          Price: Low to High
        </option>
        <option value="highToLow">
          Price: High to Low
        </option>
      </select>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          padding: "20px",
          width: "100%",
        }}
      >
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            cart={cart}
            setCart={setCart}
            wishlist={wishlist}
            setWishlist={setWishlist}
          />
        ))}
      </div>

      <Footer />
    </div>
  </div>
);
}

export default ProductList;