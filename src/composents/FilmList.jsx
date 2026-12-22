import FilmCard from "./FilmCard";

function FilmList({ films, onToggleFavori, onDelete }) {

  if (films.length === 0) {
    return (
      <div className="alert alert-warning">
        Aucun film trouvé.
      </div>
    );
  }

  return (
    <div className="row g-4">

      {films.map(film => (

        <div className="col-md-4 col-lg-3" key={film.id}>

          <FilmCard
            film={film}
            onToggleFavori={onToggleFavori}
            onDelete={onDelete}
          />

        </div>

      ))}

    </div>
  );
}

export default FilmList;