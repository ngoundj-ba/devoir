import { Link } from "react-router-dom";

function Navbar({ nbFavoris }) {

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

      <div className="container">

        <Link className="navbar-brand fw-bold fs-4" to="/">
          CINÉ+
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuNavigation"
          aria-controls="menuNavigation"
          aria-expanded="false"
          aria-label="Ouvrir le menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menuNavigation">

          <div className="navbar-nav ms-auto">

            <Link className="nav-link" to="/">
              Accueil
            </Link>

            <Link className="nav-link" to="/films">
              Films
            </Link>

            <Link className="nav-link" to="/ajouter">
              Ajouter un film
            </Link>

            <Link className="nav-link" to="/favoris">
              Favoris ({nbFavoris})
            </Link>

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;