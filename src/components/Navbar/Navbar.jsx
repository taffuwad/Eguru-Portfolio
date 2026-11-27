import { useCallback, useRef, useState } from "react";
import Logo from "./Logo";
import "./Nav.css";
import NavSection from "./NavSection";
import Menu from "./Menu";
import FullscreenNav from "./FullscreenNav";

const Navbar = ({ scrollInstanceRef }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);

  const closeMenu = useCallback(() => {
    menuToggleRef.current?.focus();
    setIsMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    if (isMenuOpen) menuToggleRef.current?.focus();
    setIsMenuOpen((open) => !open);
  }, [isMenuOpen]);

  return (
    <>
      <header className="navbar text-white mix-blend-difference z-50">
        <Logo scrollInstanceRef={scrollInstanceRef} />
        <NavSection scrollInstanceRef={scrollInstanceRef} />
        <Menu
          toggleRef={menuToggleRef}
          isOpen={isMenuOpen}
          onToggle={toggleMenu}
        />
      </header>
      <FullscreenNav
        isOpen={isMenuOpen}
        onClose={closeMenu}
        scrollInstanceRef={scrollInstanceRef}
      />
    </>
  );
};

export default Navbar;