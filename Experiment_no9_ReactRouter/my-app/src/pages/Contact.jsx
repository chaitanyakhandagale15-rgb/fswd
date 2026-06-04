function Contact() {
  const container = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "90vh",
    background: "linear-gradient(to right, #ff9966, #ff5e62)"
  }

  const form = {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    width: "300px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.2)"
  }

  const input = {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc"
  }

  const button = {
    width: "100%",
    padding: "10px",
    background: "#2ebf91",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }

  return (
    <div style={container}>
      <form style={form}>
        <h2>Contact Us</h2>
        <input style={input} type="text" placeholder="Name" />
        <input style={input} type="email" placeholder="Email" />
        <textarea style={input} placeholder="Message"></textarea>
        <button style={button}>Send</button>
      </form>
    </div>
  )
}

export default Contact