import Header from "../components/Header";
import Footer from "../components/Footer";

function Home() {
  return (
    <div>
      <Header cart={[]} />

      {/* Hero Section */}
      <section
  style={{
    textAlign: "center",
    padding: "100px 20px",
    background:
      "linear-gradient(135deg, #0f172a, #1e293b, #3b82f6)",
    color: "white",
    borderRadius: "15px",
    margin: "20px",
    overflow: "hidden",
  }}
>
  <h1
  style={{
    fontSize: "clamp(2rem, 5vw, 4rem)",
    lineHeight: "1.2",
    marginBottom: "20px",
    maxWidth: "900px",
    margin: "0 auto 20px",
    wordBreak: "break-word",
  }}
>
  Welcome to My E-Commerce Store
</h1>

  <p
    style={{
      fontSize: "clamp(1rem, 2vw, 1.5rem)",
      color: "#cbd5e1",
      maxWidth: "700px",
      margin: "0 auto",
    }}
  >
    Discover Amazing Deals on Electronics & Fashion
  </p>

  <button
    style={{
      backgroundColor: "#f59e0b",
      color: "white",
      border: "none",
      padding: "15px 30px",
      fontSize: "18px",
      borderRadius: "8px",
      cursor: "pointer",
      marginTop: "20px",
    }}
  >
    Shop Now
  </button>
</section>

      {/* Features */}
      <section
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          padding: "40px 20px",
        }}
      >
        <div>
          <h2>🚚 Free Delivery</h2>
          <p>On Orders Above ₹999</p>
        </div>

        <div>
          <h2>🔒 Secure Payment</h2>
          <p>100% Safe Transactions</p>
        </div>

        <div>
          <h2>🎁 Special Offers</h2>
          <p>Up to 50% Discount</p>
        </div>
      </section>

      {/* Featured Products */}
      <section
        style={{
          textAlign: "center",
          padding: "40px",
        }}
      >
        <h2>Featured Products</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              border: "1px solid gray",
              padding: "20px",
              width: "250px",
            }}
          >
            <h3>Wireless Headphones</h3>
            <p>₹2999</p>
            <p>⭐ 4.5</p>
          </div>

          <div
            style={{
              border: "1px solid gray",
              padding: "20px",
              width: "250px",
            }}
          >
            <h3>Smart Watch</h3>
            <p>₹4999</p>
            <p>⭐ 4.3</p>
          </div>

          <div
            style={{
              border: "1px solid gray",
              padding: "20px",
              width: "250px",
            }}
          >
            <h3>Shoes</h3>
            <p>₹2499</p>
            <p>⭐ 4.7</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;