import { Link } from "react-router-dom";
import { WEDDING } from "../../config";
import "./footer.scss";

export function Footer() {
  return (
    <footer className="footer">
      <p className="muted">
        {WEDDING.couple} • {WEDDING.dateLong}
      </p>
      <p>
        <Link to="/bilder" className="footer__link">
          Bilder från dagen
        </Link>
      </p>
    </footer>
  );
}
