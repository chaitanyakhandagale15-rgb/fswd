import { useState } from "react";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.nav}>
        <h2 style={{ margin: 0 }}>🎓 DKTE Institute</h2>

        <div>
          <button style={styles.btn} onClick={() => setPage("home")}>
            Home
          </button>

          <button style={styles.btn} onClick={() => setPage("about")}>
            About
          </button>

          <button style={styles.btn} onClick={() => setPage("courses")}>
            Courses
          </button>

          <button style={styles.btn} onClick={() => setPage("contact")}>
            Contact
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div style={styles.container}>
        {page === "home" && <Home />}
        {page === "about" && <About />}
        {page === "courses" && <Courses />}
        {page === "contact" && <Contact />}
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        © 2026 DKTE Society's Textile & Engineering Institute, Ichalkaranji
      </footer>
    </div>
  );
}

/* Home */
function Home() {
  return (
    <div style={styles.card}>
      <h1 style={styles.heading}>Welcome to DKTE Institute</h1>

      <p style={styles.text}>
        Empowering students through quality education, innovation,
        research, and industry-oriented learning.
      </p>

      <div style={styles.hero}>
        <div style={styles.heroCard}>
          <h3>5000+</h3>
          <p>Students</p>
        </div>

        <div style={styles.heroCard}>
          <h3>25+</h3>
          <p>Programs</p>
        </div>

        <div style={styles.heroCard}>
          <h3>100+</h3>
          <p>Recruiters</p>
        </div>
      </div>
    </div>
  );
}

/* About */
function About() {
  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>About Us</h2>

      <p style={styles.text}>
        DKTE Society's Textile & Engineering Institute, Ichalkaranji,
        is a prestigious autonomous institute known for academic
        excellence, innovation, and strong industry collaboration.
      </p>
    </div>
  );
}

/* Courses */
function Courses() {
  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>Courses Offered</h2>

      <ul style={styles.list}>
        <li> Computer Science Engineering</li>
        <li> Textile Engineering</li>
        <li> Mechanical Engineering</li>
        <li> Electrical Engineering</li>
        <li> Electronics & Telecommunication Engineering</li>
      </ul>
    </div>
  );
}

/* Contact */
function Contact() {
  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>Contact Us</h2>

      <p style={styles.text}> info@dkte.ac.in</p>
      <p style={styles.text}> Ichalkaranji, Maharashtra</p>
      <p style={styles.text}> +91 XXXXX XXXXX</p>
    </div>
  );
}

/* Styles */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    fontFamily: "Segoe UI, sans-serif",
    background: "#FFF7ED",
  },

  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#1E3A8A",
    color: "white",
    padding: "18px 35px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  btn: {
    marginLeft: "10px",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#F97316",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "14px",
  },

  container: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "18px",
    maxWidth: "850px",
    width: "100%",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  },

  heading: {
    color: "#1E3A8A",
    marginBottom: "15px",
  },

  text: {
    color: "#444",
    lineHeight: "1.8",
  },

  hero: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "30px",
    flexWrap: "wrap",
  },

  heroCard: {
    background: "#F8FAFC",
    padding: "20px",
    borderRadius: "12px",
    minWidth: "140px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },

  list: {
    listStyle: "none",
    padding: 0,
    lineHeight: "2.2",
    fontSize: "18px",
  },

  footer: {
    background: "#1E3A8A",
    color: "white",
    textAlign: "center",
    padding: "15px",
  },
};

export default App;