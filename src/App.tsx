import { Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import SifaAssurance from './components/SifaAssurance';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>

      {/* The Sifa Assurance Section */}
      <SifaAssurance />

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

export default App;
