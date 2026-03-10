import { FaGithub, FaTwitter } from "react-icons/fa";
import "../styles/footer.scss";

function Footer() {
  return (
    <footer className="footer">

      <div className="icons">
        <FaGithub />
        <FaTwitter />
      </div>

      <p>© 2026 Minimal Landing Page</p>

    </footer>
  );
}

export default Footer;
