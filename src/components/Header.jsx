// 1. Import React
import { Link } from 'react-router-dom';

// 2. Define the component
function Header() {
  return (
    <header>
      <nav>
        {/* 4. Fix links to use React Router (see below) */}
        <a href="/" className="logo">Ahamed Sagor</a> 
        <ul className="nav-links">
    <li><Link to="/">Home</Link></li>
    <li><Link to="/about">About</Link></li>
    <li><Link to="/projects">Projects</Link></li>
    <li><Link to="/contact">Contact</Link></li>
</ul>
        <div className="hamburger">
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
        </div>
      </nav>
    </header>
  );
}

// 3. Export the component
export default Header;