function Home() {
  const container = {
    height: "90vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #8360c3, #2ebf91)",
    color: "white"
  }

  const card = {
    padding: "40px",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    textAlign: "center",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
  }

  const button = {
    marginTop: "20px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    background: "#ff7e5f",
    color: "white",
    cursor: "pointer"
  }

  return (
    <div style={container}>
      <div style={card}>
        <h1>Welcome to My Website 🚀</h1>
        <p>Modern React UI using Vite</p>
        <button style={button}>Explore</button>
      </div>
    </div>
  )
}

export default Home