import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import ProjectDetail from "./pages/ProjectDetail";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />

      <a
        className="floating-whatsapp"
        href="https://wa.me/919913014019"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with AHF Furniture on WhatsApp"
      >
        <span className="whatsapp-symbol">✆</span>
        <span>Chat with us</span>
      </a>
    </BrowserRouter>
  );
}