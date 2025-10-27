import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import MenuBar from "./components/MenuBar";
import Home from "./pages/Home";
import "./App.css";
// import Sparkles from './components/Sparkles'
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Service from "./pages/Service";


export default function App() {
  return (
    <Router>
      {/* <Sparkles /> */}
      <MenuBar />
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/realisation" element={<Service />} />
      
       
      </Routes>
      <Footer />
    
    </Router >
  );
}
