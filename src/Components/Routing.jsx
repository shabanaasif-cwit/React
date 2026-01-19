import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';

// Style function for active links
const navLinkStyles = ({ isActive }) => ({
  color: isActive ? '#007bff' : '#333',
  textDecoration: isActive ? 'none' : 'underline',
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '5px 10px'
});

function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

function Gallery() {
  return <h1>Gallery Page</h1>;
}

function Contact() {
  return <h1>Contact Page</h1>;
}

export default function Routing() {
  return (
    <BrowserRouter>
      {/* Navigation with NavLink for active styling */}
      <nav style={{ marginBottom: '20px' }}>
        <NavLink to="/" style={navLinkStyles}>Home</NavLink> |{" "}
        <NavLink to="/gallery" style={navLinkStyles}>Gallery</NavLink> |{" "}
        <NavLink to="/contact" style={navLinkStyles}>Contact</NavLink> |{" "}
        <NavLink to="/about" style={navLinkStyles}>About</NavLink>

      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Gallery />} />
        <Route path="/gallery" element={<Contact />} />
        <Route path="/about" element={<About />} />

      </Routes>
    </BrowserRouter>
  );
}