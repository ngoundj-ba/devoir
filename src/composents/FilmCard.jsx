function FilmCard({ film, onToggleFavori, onDelete }) {

  return (
    <div className="card h-100 shadow-sm">

      <img
        src={film.image}
        className="card-img-top"
        alt={film.titre}
        style={{ height: "300px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">

        <h5 className="card-title fw-bold">
          {film.titre}
        </h5>

        <p className="card-text mb-1">
          <strong>Réalisateur :</strong> {film.realisateur}
        </p>

        <p className="card-text mb-1">
          <strong>Année :</strong> {film.annee}
        </p>

        <p className="card-text mb-1">
          <strong>Genre :</strong> {film.genre}
        </p>

        <p className="card-text mb-3">
          <strong>Note :</strong> ⭐ {film.note}/10
        </p>

        <div className="mt-auto d-flex gap-2">

          <button
            className={`btn btn-sm ${
              film.favori ? "btn-danger" : "btn-outline-danger"
            }`}
            onClick={() => onToggleFavori(film.id)}
          >
            {film.favori ? "♥ Favori" : "♡ Favori"}
          </button>

          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => onDelete(film.id)}
          >
            Supprimer
          </button>

        </div>

      </div>

    </div>
  );
}

export default FilmCard;