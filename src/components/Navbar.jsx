function Navbar() {
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <button onClick={() => handleScroll("about")}>About</button>
      <button onClick={() => handleScroll("education")}>Education</button>
      <button onClick={() => handleScroll("skill")}>Skill</button>
      <button onClick={() => handleScroll("faq")}>FAQ</button>
      <button onClick={() => handleScroll("contact")}>Contact</button>
    </nav>
  );
}

export default Navbar;
