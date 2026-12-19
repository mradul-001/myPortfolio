import { WindMark } from "./icons";

function Header() {
  return (
    <header className="site-header pad">
      <a className="mark" href="#top" aria-label="Mradul Sonkar, back to top">
        <WindMark />
      </a>
      <nav aria-label="Sections">
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
