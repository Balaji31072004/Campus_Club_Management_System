import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Welcome to Campus Club Management</h1>
      <p>Manage clubs, members, and categories all in one place.</p>
    </div>
  );
}

function About() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>About This Project</h1>
      <p>
        This system helps manage campus clubs efficiently with secure JWT
        authentication, React frontend, and Spring Boot backend.
      </p>
    </div>
  );
}

function Contact() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Contact Us</h1>
      <p>Email: support@campusclubs.edu</p>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <nav
        style={{
          backgroundColor: "#0a3d62",
          padding: "1rem",
          display: "flex",
          justifyContent: "center",
          gap: "2rem",
        }}
      >
        <Link style={{ color: "white", textDecoration: "none", fontWeight: "bold" }} to="/">
          Home
        </Link>
        <Link style={{ color: "white", textDecoration: "none", fontWeight: "bold" }} to="/about">
          About
        </Link>
        <Link style={{ color: "white", textDecoration: "none", fontWeight: "bold" }} to="/contact">
          Contact
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
