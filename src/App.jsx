import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

import Navbar from "./composents/Navbar";
import "../composents/FilmList" from "src/pages/Favoris.jsx";

const filmsInitiaux = [
  {
    id: 1,
    titre: "Inception",
    realisateur: "Christopher Nolan",
    annee: 2010,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Inception",
    favori: false
  },
  {
    id: 2,
    titre: "Titanic",
    realisateur: "James Cameron",
    annee: 1997,
    genre: "Romance",
    note: 8,
    image: "https://placehold.co/300x400?text=Titanic",
    favori: false
  },
  {
    id: 3,
    titre: "Avatar",
    realisateur: "James Cameron",
    annee: 2009,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Avatar",
    favori: false
  },
  {
    id: 4,
    titre: "The Dark Knight",
    realisateur: "Christopher Nolan",
    annee: 2008,
    genre: "Action",
    note: 10,
    image: "https://placehold.co/300x400?text=Dark+Knight",
    favori: false
  },
  {
    id: 5,
    titre: "Gladiator",
    realisateur: "Ridley Scott",
    annee: 2000,
    genre: "Action",
    note: 8,
    image: "https://placehold.co/300x400?text=Gladiator",
    favori: false
  }
];

function App() {

  const [films, setFilms] = useState(() => {

    const sauvegarde = localStorage.getItem("cineplus_films");

    return sauvegarde
      ? JSON.parse(sauvegarde)
      : filmsInitiaux;

  });

  // Sauvegarder les films automatiquement
  useEffect(() => {

    localStorage.setItem(
      "cineplus_films",
      JSON.stringify(films)
    );

  }, [films]);

  // Ajouter un film
  const ajouterFilm = (film) => {

    setFilms(prevFilms => [
      ...prevFilms,
      {
        ...film,
        id: Date.now(),
        favori: false
      }
    ]);

  };

  // Ajouter ou retirer des favoris
  const toggleFavori = (id) => {

    setFilms(prevFilms =>
      prevFilms.map(f =>
        f.id === id
          ? { ...f, favori: !f.favori }
          : f
      )
    );

  };

  // Supprimer un film
  const supprimerFilm = (id) => {

    setFilms(prevFilms =>
      prevFilms.filter(f => f.id !== id)
    );

  };

  // Calculer le nombre de favoris
  const nbFavoris = films.filter(f => f.favori).length;

  return (

    <>

      <Navbar nbFavoris={nbFavoris} />

      <div className="container mt-4">

        <Routes>

          <Route
            path="/"
            element={
              <Accueil
                nbFilms={films.length}
                nbFavoris={nbFavoris}
              />
            }
          />

          <Route
            path="/films"
            element={
              <Films
                films={films}
                onToggleFavori={toggleFavori}
                onDelete={supprimerFilm}
              />
            }
          />

          <Route
            path="/ajouter"
            element={
              <AjouterFilm onAddFilm={ajouterFilm} />
            }
          />

          <Route
            path="/favoris"
            element={
              <Favoris
                films={films}
                onToggleFavori={toggleFavori}
                onDelete={supprimerFilm}
              />
            }
          />

        </Routes>

      </div>

    </>

  );
}

export default App;