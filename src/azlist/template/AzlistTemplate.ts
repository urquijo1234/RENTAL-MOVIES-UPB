import Movie from '../types/Movie.js'

export default class AzlistTemplate {
  constructor(private movies: Movie[]) {}

  readonly setMovies = (movies: Movie[]) => {
    this.movies = movies
  }

  readonly getMoviesHTML = (): string => {
    if (this.movies.length === 0) { 
      return `
        <div class="no-movie">
          <p>No movies found matching your selection.</p>
          <img src="./asset/img/not-icon.png" alt="Not found">
        </div>
      `
    }

    return `
      <div class="movies-list">
        ${this.movies.map(movie => `
          <div class="movie-item">
            <img src="./asset/img/${movie.thumbnail}" alt="${movie.title}" onerror="this.src=\"./asset/img/not-icon.png\">
            <p>${movie.title}</p>
          </div>
        `).join('')}
      </div>
    `
  }
}