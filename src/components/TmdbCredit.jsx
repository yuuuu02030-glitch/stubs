import logo from "../assets/tmdb-logo.svg";
import "./TmdbCredit.css";

function TmdbCredit() {
  return (
    <footer className="tmdb-credit">
      <a
        href="https://www.themoviedb.org/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src={logo} alt="TMDBのロゴ" />
      </a>
      <p>
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
    </footer>
  );
}

export default TmdbCredit;
