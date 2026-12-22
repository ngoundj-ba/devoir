import FilmList from "../components/FilmList";

function Favoris({ films, onToggleFavori, onDelete }) {

  const resultats = films.filter(film => film.favori);

  return (

    <div>

      <h2 className="mb-4">Mes films favoris</h2>

      {resultats.length === 0 ? (

        <div className="alert alert-info">
          Vous n'avez pas encore de films favoris.
        </div>

      ) : (

        <FilmList
          films={resultats}
          onToggleFavori={onToggleFavori}
          onDelete={onDelete}
        />

      )}

    </div>

  );
}

export default Favoris;