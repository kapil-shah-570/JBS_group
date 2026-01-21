// import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">JSB</div>
      <ul>
        <li>Home</li>
        <li>Our Businesses</li>
        <li>About Us</li>
        <li>Resources</li>
        <li>Life at JSB</li>
      </ul>
      <button className="btn-red">Contact Us</button>
    </nav>
  );
}
