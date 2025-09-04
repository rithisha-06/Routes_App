import React, { useState } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

function App() {
  const [page, setPage] = useState("home");

  const navStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "12px",
    background: " #161515ff",
    boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
    position: "sticky",
    top: 0,
    zIndex: 1000
  };
   
   
    <div style={{ fontWeight: "bold", fontSize: "18px" }}>
          Route App
    </div>

  const buttonStyle = (active) => ({
    margin: "0 10px",
    padding: "8px 18px",
    borderRadius: "20px",
    border: "none",
    background: active ? "#fff" : "rgba(255,255,255,0.3)",
    color: active ? "#ff7e5f" : "white",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    transition: "all 0.3s ease",
    boxShadow: active ? "0 4px 8px rgba(0,0,0,0.2)" : "none"
  });

  return (
    <div>
      <nav style={navStyle}>
        <button onClick={() => setPage("home")} style={buttonStyle(page === "home")}>Home</button>
        <button onClick={() => setPage("about")} style={buttonStyle(page === "about")}>About</button>
        <button onClick={() => setPage("gallery")} style={buttonStyle(page === "gallery")}>Gallery</button>
        <button onClick={() => setPage("contact")} style={buttonStyle(page === "contact")}>Contact</button>
      </nav>

      {page === "home" && <Home />}
      {page === "about" && <About />}
      {page === "gallery" && <Gallery />}
      {page === "contact" && <Contact />}
    </div>
  );
}

export default App;
