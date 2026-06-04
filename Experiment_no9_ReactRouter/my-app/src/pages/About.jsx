function About() {
  const section = {
    padding: "60px",
    textAlign: "center",
    background: "#f5f7fa",
    minHeight: "90vh"
  }

  const box = {
    maxWidth: "600px",
    margin: "auto",
    padding: "30px",
    borderRadius: "12px",
    background: "white",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
  }

  return (
    <div style={section}>
      <div style={box}>
        <h1>About Us</h1>
        <p>This is a beautifully designed React app using inline CSS.</p>
      </div>
    </div>
  )
}

export default About