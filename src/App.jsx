import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import ContactPage from './ContactPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      

      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
