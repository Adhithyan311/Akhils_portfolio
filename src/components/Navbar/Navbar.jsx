import "./Navbar.css";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Container from "../../Container/Container";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth > 900) {
      setIsOpen(false);
    }
  };

  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);
  const handleNavClick = (href) => {
  const section = document.querySelector(href);

  if (section) {
    const navbarHeight = 90;

    const y =
      section.getBoundingClientRect().top +
      window.pageYOffset -
      navbarHeight;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  }

  setIsOpen(false);
};
 const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#story" },
  { name: "Expertise", href: "#expertise" },
  { name: "Experience", href: "#experience" },
  { name: "Awards", href: "#achievements" },
  { name: "Certificates", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

  return (
    <header className="navbar">
      <Container>

        <motion.nav
          className={`navbar-wrapper ${scrolled ? "scrolled" : ""}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        >

          <a href="#home" className="logo" onClick={closeMenu}>
            <span className="logo-main">APS</span>
            <span className="logo-dot"></span>
          </a>

          {/* Desktop Links */}
          <ul className="nav-links desktop-only">
            {navLinks.map((link) => (
              <li key={link.name}>
               <a
  href={link.href}
  onClick={(e) => {
    e.preventDefault();
    handleNavClick(link.href);
  }}
>
  {link.name}
</a>
              </li>
            ))}
          </ul>

          {/* Mobile toggle button */}
          <button className="mobile-toggle-btn" onClick={toggleMenu} aria-label="Toggle Menu">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </motion.nav>

      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-nav-overlay"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <ul className="mobile-nav-links">
              {navLinks.map((link, idx) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <a
  href={link.href}
  onClick={(e) => {
    e.preventDefault();
    handleNavClick(link.href);
  }}
>
  {link.name}
</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;