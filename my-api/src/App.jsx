import axios from 'axios'
import React, { useEffect, useState } from 'react'

function App() {
  const [movies , SetMovies ] = useState([])

  useEffect(()=>{
    axios
    .get("https://api.themoviedb.org/3/movie/popular?api_key=c82ab0405fb981cfd52454edfc40eb87")
    .then ((Response) => {
      SetMovies(Response.data.results);
      })
    .catch((error)=>{
      console.log ("erreur lors de la recuperation des films :" , error);
    })  

  }, [])



 return (
  <div className="min-h-screen bg-gray-900 text-white">
    <header className="p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        🎬 Films Populaires
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div
              key={movie.id}
              className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-72 object-cover"
              />

              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">
                  {movie.title}
                </h3>

                <p className="text-yellow-400 font-medium">
                  ⭐ {movie.vote_average}
                </p>

                <p className="text-gray-300 text-sm mt-2 line-clamp-3">
                  {movie.overview}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-400">
            Chargement...
          </p>
        )}
      </div>
    </header>
  </div>
);
}

export default App
