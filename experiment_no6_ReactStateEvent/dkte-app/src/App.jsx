import { useState } from "react";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.nav}>
        <h2 style={styles.logo}>
          ⚛️ React State Management & Event Handling
        </h2>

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
        © 2026 React State Management & Event Handling Demo
      </footer>
    </div>
  );
}

/* Home Component */
function Home() {
  const [isPlaced, setIsPlaced] = useState(false);

  const handleStatusChange = () => {
    setIsPlaced(!isPlaced);
  };

  return (
    <div style={styles.card}>
      <h1 style={styles.heading}>State Management Demo</h1>

      <p style={styles.text}>
        Click the button below to update the student placement status
        using React State and Event Handling.
      </p>

      <div style={styles.profileCard}>
        <h2 style={{ color: "#1E3A8A", marginBottom: "15px" }}>
          Student Placement Status
        </h2>

        <h3
          style={{
            color: isPlaced ? "#16A34A" : "#DC2626",
            marginBottom: "10px",
          }}
        >
          {isPlaced
            ? "🎉 Placed at TCS"
            : "📚 Currently Preparing"}
        </h3>

        <p>
          {isPlaced
            ? "Congratulations! Placement achieved."
            : "Keep learning and preparing for placements."}
        </p>
      </div>

      <button
        style={styles.actionBtn}
        onClick={handleStatusChange}
      >
        {isPlaced ? "Reset Status" : "Update Status"}
      </button>
    </div>
  );
}

/* About Component */
function About() {
  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>About React State</h2>

      <p style={styles.text}>
        React State allows components to store dynamic data.
        Whenever the state changes, React automatically updates
        the user interface without reloading the page.
      </p>
    </div>
  );
}

/* Reusable Component */
function Course(props) {
  return (
    <div style={styles.courseCard}>
      <h3>{props.name}</h3>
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
      <h2 style={styles.heading}>Contact Us</h2>

      <p style={styles.text}>📧 info@dkte.ac.in</p>
      <p style={styles.text}>📍 Ichalkaranji, Maharashtra</p>
      <p style={styles.text}>📞 +91 XXXXX XXXXX</p>
    </div>
  );
}

/* Styles */
const styles = {
  page: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    fontFamily: "Segoe UI, sans-serif",
    background: "#FFF7ED",
  },

  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#1E3A8A",
    color: "white",
    padding: "15px 30px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  },

  logo: {
    fontSize: "1.7rem",
    fontWeight: "700",
  },

  btn: {
    marginLeft: "10px",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#F97316",
    color: "white",
    cursor: "pointer",
    fontWeight: "600",
  },

  container: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "700px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },

  heading: {
    color: "#1E3A8A",
    fontSize: "2.2rem",
    marginBottom: "15px",
  },

  text: {
    color: "#555",
    lineHeight: "1.8",
    marginBottom: "20px",
  },

  profileCard: {
    background: "#FFF1E6",
    padding: "25px",
    borderRadius: "15px",
    margin: "25px auto",
    maxWidth: "450px",
    borderLeft: "6px solid #F97316",
  },

  actionBtn: {
    background: "#F97316",
    color: "white",
    border: "none",
    padding: "12px 24px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px",
  },

  courseGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "15px",
    marginTop: "20px",
  },

  courseCard: {
    background: "#FFF1E6",
    padding: "20px",
    borderRadius: "12px",
    borderTop: "4px solid #F97316",
    fontWeight: "600",
  },

  footer: {
    background: "#1E3A8A",
    color: "white",
    textAlign: "center",
    padding: "15px",
  },
};

export default App;