function Sidebar() {
  return (
    <div
      className="sidebar"
      style={{
        width: "220px",
        padding: "20px",
        borderRight: "1px solid gray",
      }}
    >
      <h3>Categories</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>📱 Electronics</li>
        <li>👕 Fashion</li>
        <li>🛒 Cart</li>
        <li>❤️ Wishlist</li>
      </ul>
    </div>
  );
}

export default Sidebar;