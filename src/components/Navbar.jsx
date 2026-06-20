import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
  <div className="nav-inner">

    <a href="#home" className="logo">
      Portfolio
    </a>

    <nav className="nav-links">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#services">Services</a>
      <a href="#contact">Contact</a>
    </nav>

  </div>
</header>
  );
}

export default Navbar;