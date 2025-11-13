import { useState } from "react";
import emailImage from "./assets/image.png"; 
import axios from "axios";   // ✅ Correct import

function App() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isValid, setIsValid] = useState(null);

  // ✅ Replace old handleSubmit with backend POST request
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/validate-email", {
        email,
      });

      setIsValid(res.data.valid);
      setMessage(res.data.message);
    } catch (error) {
      console.error(error);
      setIsValid(false);
      setMessage("Server error. Please try again!");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        margin: 0,
        padding: 0,
        overflow: "hidden",
        background: "linear-gradient(135deg, #001f3f, #004080, #0059b3, #007bff)",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        color: "white",
        fontFamily: "system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* HEADER */}
      <header
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          color: "white",
          padding: "1rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            src={emailImage}
            alt="Logo"
            style={{ width: "35px", height: "35px", borderRadius: "6px" }}
          />
          <h2 style={{ margin: 0, fontWeight: "600" }}>Email Validator</h2>
        </div>

        <nav>
          <a
            href="#home"
            style={{
              color: "white",
              marginRight: "1rem",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            Home
          </a>
          <a
            href="#about"
            style={{
              color: "white",
              marginRight: "1rem",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            About
          </a>
          <a
            href="#contact"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            Contact
          </a>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            padding: "2rem",
            borderRadius: "15px",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
            width: "320px",
            textAlign: "center",
            backdropFilter: "blur(8px)",
          }}
        >
          <h1 style={{ marginBottom: "1rem" }}>Check Your Email</h1>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                padding: "10px",
                width: "250px",
                borderRadius: "8px",
                border: "none",
                marginBottom: "10px",
                outline: "none",
              }}
            />
            <br />
            <button
              type="submit"
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#00bfff",
                color: "white",
                cursor: "pointer",
                fontWeight: "bold",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#0099cc")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#00bfff")}
            >
              Validate
            </button>
          </form>

          {message && (
            <p
              style={{
                marginTop: "15px",
                color: isValid ? "#90ee90" : "#ff7373",
                fontWeight: "bold",
              }}
            >
              {message}
            </p>
          )}
        </div>
      </main>

      {/* FOOTER */}
      <footer
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          color: "white",
          textAlign: "center",
          padding: "1rem",
        }}
      >
        <p style={{ margin: 0 }}>
          © {new Date().getFullYear()} Email Validator | Built with ❤️ by Shalini
        </p>
      </footer>
    </div>
  );
}

export default App;
