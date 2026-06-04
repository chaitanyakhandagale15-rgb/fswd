import React from "react";

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      category: "Electronics",
      inStock: true,
    },
    {
      id: 2,
      name: "Mobile",
      price: 25000,
      category: "Electronics",
      inStock: false,
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000,
      category: "Accessories",
      inStock: true,
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 4500,
      category: "Accessories",
      inStock: true,
    },
    {
      id: 5,
      name: "Camera",
      price: 35000,
      category: "Electronics",
      inStock: false,
    },
    {
      id: 6,
      name: "Printer",
      price: 8500,
      category: "Office",
      inStock: true,
    },
  ];

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <h1>🛒 DKTE Product Mall</h1>
        <p>Rendering Lists & Conditional UI in React</p>
      </header>

      {/* Product Count */}
      <div style={styles.summary}>
        <h3>Total Products : {products.length}</h3>
      </div>

      {/* Product List Rendering */}
      <div style={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        © 2026 DKTE Product Mall
      </footer>
    </div>
  );
}

/* Reusable Product Component */
function ProductCard({ product }) {
  return (
    <div style={styles.card}>
      <div style={styles.icon}>{product.icon}</div>

      <h2 style={{ color: "#1E293B" }}>{product.name}</h2>
      

      <p>
        <strong>Category:</strong> {product.category}
      </p>

      <p style={styles.price}>
        ₹{product.price}
      </p>

      {/* Conditional Rendering */}
      {product.inStock ? (
        <div style={styles.available}>
           Available
        </div>
      ) : (
        <div style={styles.unavailable}>
        Out of Stock
        </div>
      )}
    </div>
  );
}

/* Styles */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#FFF7ED",
    fontFamily: "Segoe UI, sans-serif",
    padding: "20px",
  },

  header: {
    background: "#1E3A8A",
    color: "white",
    textAlign: "center",
    padding: "25px",
    borderRadius: "15px",
  },

  summary: {
    textAlign: "center",
    margin: "25px 0",
    color: "#1E3A8A",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px",
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    borderTop: "5px solid #F97316",
  },

  icon: {
    fontSize: "55px",
  },

  price: {
    fontSize: "20px",
    color: "#F97316",
    fontWeight: "bold",
  },

  available: {
    background: "#DCFCE7",
    color: "#166534",
    padding: "10px",
    borderRadius: "20px",
    marginTop: "10px",
    fontWeight: "600",
  },

  unavailable: {
    background: "#FEE2E2",
    color: "#B91C1C",
    padding: "10px",
    borderRadius: "20px",
    marginTop: "10px",
    fontWeight: "600",
  },

  footer: {
    marginTop: "30px",
    background: "#1E3A8A",
    color: "white",
    textAlign: "center",
    padding: "15px",
    borderRadius: "10px",
  },
};

export default App;