import { useState } from "react";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.nav}>
        <h2 style={{ margin: 0 }}>⚛️ React Components & Props Demo</h2>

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

      {/* Content */}
      <div style={styles.container}>
        {page === "home" && <Home />}
        {page === "about" && <About />}
        {page === "courses" && <Courses />}
        {page === "contact" && <Contact />}
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        © 2026 React Components & Props Based Application
      </footer>
    </div>
  );
}

/* Home Component */
function Home() {
  return (
    <div style={styles.card}>
      <h1 style={styles.heading}>Welcome to React SPA</h1>

      <p style={styles.text}>
        This project demonstrates React Components, Navigation,
        State Management and Reusable Components using Props.
      </p>

      <div style={styles.stats}>
        <div style={styles.statBox}>
          <h3>4</h3>
          <p>Pages</p>
        </div>

        <div style={styles.statBox}>
          <h3>1</h3>
          <p>Reusable Component</p>
        </div>

        <div style={styles.statBox}>
          <h3>React</h3>
          <p>Single Page App</p>
        </div>
      </div>
    </div>
  );
}

/* About Component */
function About() {
  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>About Project</h2>

      <p style={styles.text}>
        This application is built using React Functional Components.
        Navigation is handled using useState(), and reusable
        components are implemented through Props.
      </p>
    </div>
  );
}

/* Reusable Component using Props */
function Course(props) {
  return (
    <div style={styles.courseCard}>
      <h3>{props.name}</h3>
      <p>Reusable Component using Props</p>
    </div>
  );
}

/* Courses Component */
function Courses() {
  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>Courses Offered</h2>

      <div style={styles.courseGrid}>
        <Course name="Computer Science Engineering" />
        <Course name="Textile Engineering" />
        <Course name="Mechanical Engineering" />
        <Course name="Electrical Engineering" />
      </div>
    </div>
  );
}

/* Contact Component */
function Contact() {
  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>Contact Information</h2>

      <p style={styles.text}>📧 reactdemo@gmail.com</p>
      <p style={styles.text}>📍 Ichalkaranji, Maharashtra</p>
      <p style={styles.text}>📞 +91 XXXXX XXXXX</p>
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
    padding: "15px 30px",
    background: "#1E3A8A",
    color: "white",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },

  btn: {
    marginLeft: "10px",
    padding: "8px 16px",
    background: "#F97316",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
  },

  container: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
  },

  card: {
    background: "white",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    maxWidth: "900px",
    width: "100%",
    textAlign: "center",
  },

  heading: {
    color: "#1E3A8A",
    marginBottom: "15px",
  },

  text: {
    color: "#444",
    lineHeight: "1.8",
  },

  stats: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "25px",
    flexWrap: "wrap",
  },

  statBox: {
    background: "#FFF1E6",
    padding: "20px",
    borderRadius: "10px",
    minWidth: "140px",
    borderLeft: "4px solid #F97316",
  },

  courseGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },

  courseCard: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    borderTop: "4px solid #F97316",
  },

  footer: {
    background: "#1E3A8A",
    color: "white",
    textAlign: "center",
    padding: "12px",
  },
};

export default App;